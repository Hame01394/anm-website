
import { NextResponse } from "next/server";
import {
  getGoogleDriveAccessToken,
  getOrCreateMediaFolder,
} from "@/lib/google-drive";
import { requireNewsroomAdmin } from "@/lib/require-newsroom-admin";

const MAX_FILE_SIZE = 15 * 1024 * 1024;
const MAX_CHUNK_SIZE = 4 * 1024 * 1024;

const allowedTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

function jsonError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

function isValidUploadUrl(value: string) {
  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" &&
      (url.hostname === "www.googleapis.com" ||
        url.hostname === "upload.googleapis.com")
    );
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    await requireNewsroomAdmin(request.headers);

    const url = new URL(request.url);
    const action = url.searchParams.get("action");

    // Start a resumable Google Drive upload.
    if (action === "init") {
      const body = await request.json();

      const name = String(body.name || "event-photo");
      const size = Number(body.size);
      const type = String(body.type || "");

      if (!allowedTypes.includes(type)) {
        return jsonError("Only JPEG, PNG and WebP images are allowed.");
      }

      if (
        !Number.isSafeInteger(size) ||
        size <= 0 ||
        size > MAX_FILE_SIZE
      ) {
        return jsonError("Each photograph must be 15 MB or smaller.");
      }

      const accessToken = await getGoogleDriveAccessToken();
      const folderId = await getOrCreateMediaFolder(accessToken);

      const extension =
        type === "image/jpeg"
          ? "jpg"
          : type.split("/")[1];

      const filename =
        `anm-${Date.now()}-${crypto.randomUUID()}.${extension}`;

      const metadata = {
        name: filename,
        mimeType: type,
        parents: [folderId],
        description: `ANM Media Library photograph: ${name}`,
      };

      const response = await fetch(
        "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
            "X-Upload-Content-Type": type,
            "X-Upload-Content-Length": String(size),
          },
          body: JSON.stringify(metadata),
          cache: "no-store",
        }
      );

      if (!response.ok) {
        const detail = await response.text();
        console.error("Drive resumable session error:", detail);
        throw new Error("Google Drive could not start the photo upload.");
      }

      const uploadUrl = response.headers.get("location");

      if (!uploadUrl || !isValidUploadUrl(uploadUrl)) {
        throw new Error("Google Drive did not return a valid upload session.");
      }

      return NextResponse.json({ success: true, uploadUrl });
    }

    // Forward one chunk to the Google Drive resumable session.
    if (action === "chunk") {
      const uploadUrl = request.headers.get("x-upload-session") || "";
      const totalSize = Number(request.headers.get("x-file-size"));
      const start = Number(request.headers.get("x-chunk-start"));
      const end = Number(request.headers.get("x-chunk-end"));
      const type = request.headers.get("x-file-type") || "";

      if (!isValidUploadUrl(uploadUrl)) {
        return jsonError("Invalid or expired upload session.");
      }

      if (!allowedTypes.includes(type)) {
        return jsonError("Unsupported image format.");
      }

      if (
        !Number.isSafeInteger(totalSize) ||
        totalSize <= 0 ||
        totalSize > MAX_FILE_SIZE ||
        !Number.isSafeInteger(start) ||
        !Number.isSafeInteger(end) ||
        start < 0 ||
        end < start ||
        end >= totalSize ||
        end - start + 1 > MAX_CHUNK_SIZE
      ) {
        return jsonError("Invalid upload chunk.");
      }

      const chunk = await request.arrayBuffer();

      if (chunk.byteLength !== end - start + 1) {
        return jsonError("The uploaded chunk size does not match.");
      }

      const accessToken = await getGoogleDriveAccessToken();

      const response = await fetch(uploadUrl, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": type,
          "Content-Range": `bytes ${start}-${end}/${totalSize}`,
        },
        body: chunk,
        cache: "no-store",
      });

      // Google returns 308 while more chunks are required.
      if (response.status === 308) {
        return NextResponse.json({
          success: true,
          complete: false,
        });
      }

      const resultText = await response.text();
      let result: { id?: string; name?: string } = {};

      try {
        result = resultText ? JSON.parse(resultText) : {};
      } catch {
        // Handle an unexpected Google Drive response below.
      }

      if (!response.ok || !result.id) {
        console.error("Google Drive chunk upload failed:", resultText);
        throw new Error("Google Drive could not complete the photo upload.");
      }

      // Make only this uploaded image publicly viewable.
      const permissionResponse = await fetch(
        `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(result.id)}/permissions`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            type: "anyone",
            role: "reader",
          }),
          cache: "no-store",
        }
      );

      if (!permissionResponse.ok) {
        const detail = await permissionResponse.text();
        console.error("Drive permission error:", detail);

        throw new Error(
          "The photo uploaded, but public viewing could not be enabled."
        );
      }

      return NextResponse.json({
        success: true,
        complete: true,
        id: result.id,
        url: `https://drive.google.com/uc?export=view&id=${result.id}`,
      });
    }

    return jsonError("Unknown upload operation.");
  } catch (error) {
    console.error("Media photo upload failed:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to upload the event photograph.",
      },
      { status: 500 }
    );
  }
}
