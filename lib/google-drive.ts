
import { randomUUID } from "crypto";

const DRIVE_API = "https://www.googleapis.com/drive/v3";

function getRequiredEnv(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

export async function getGoogleDriveAccessToken() {
  const clientId = getRequiredEnv("GOOGLE_DRIVE_CLIENT_ID");
  const clientSecret = getRequiredEnv("GOOGLE_DRIVE_CLIENT_SECRET");
  const refreshToken = getRequiredEnv("GOOGLE_DRIVE_REFRESH_TOKEN");

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: "refresh_token",
    }),
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok || !result.access_token) {
    console.error("Google token refresh failed:", result);
    throw new Error("Unable to authenticate with Google Drive.");
  }

  return result.access_token as string;
}

export async function getOrCreateMediaFolder(accessToken: string) {
  const folderName = "ANM Website Media";

  const searchParams = new URLSearchParams({
    q: `name = '${folderName}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`,
    fields: "files(id,name)",
    pageSize: "10",
    spaces: "drive",
  });

  const searchResponse = await fetch(
    `${DRIVE_API}/files?${searchParams.toString()}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    }
  );

  const searchResult = await searchResponse.json();

  if (!searchResponse.ok) {
    console.error("Google Drive folder search failed:", searchResult);
    throw new Error("Unable to find the ANM media folder.");
  }

  if (searchResult.files?.length > 0) {
    return searchResult.files[0].id as string;
  }

  const createResponse = await fetch(`${DRIVE_API}/files`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: folderName,
      mimeType: "application/vnd.google-apps.folder",
    }),
    cache: "no-store",
  });

  const createdFolder = await createResponse.json();

  if (!createResponse.ok || !createdFolder.id) {
    console.error("Google Drive folder creation failed:", createdFolder);
    throw new Error("Unable to create the ANM media folder.");
  }

  return createdFolder.id as string;
}

export async function uploadImageToGoogleDrive(file: File) {
  const accessToken = await getGoogleDriveAccessToken();
  const folderId = await getOrCreateMediaFolder(accessToken);

  const boundary = `anm_${randomUUID()}`;
  const extension = file.type.split("/")[1].replace("jpeg", "jpg");
  const safeFilename = file.name
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .slice(-120);

  const filename = `anm-${Date.now()}-${randomUUID()}.${extension}`;

  const metadata = JSON.stringify({
    name: filename || safeFilename,
    mimeType: file.type,
    parents: [folderId],
  });

  const fileBuffer = Buffer.from(await file.arrayBuffer());

  const body = Buffer.concat([
    Buffer.from(
      `--${boundary}\r\n` +
        `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
        `${metadata}\r\n`
    ),
    Buffer.from(
      `--${boundary}\r\n` +
        `Content-Type: ${file.type}\r\n\r\n`
    ),
    fileBuffer,
    Buffer.from(`\r\n--${boundary}--`),
  ]);

  const uploadResponse = await fetch(
    "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": `multipart/related; boundary=${boundary}`,
      },
      body: body as unknown as BodyInit,
      cache: "no-store",
    }
  );

  const uploadedFile = await uploadResponse.json();

  if (!uploadResponse.ok || !uploadedFile.id) {
    console.error("Google Drive upload failed:", uploadedFile);
    throw new Error("Google Drive could not store the image.");
  }

  // Only this uploaded image is made publicly viewable.
  const permissionResponse = await fetch(
    `${DRIVE_API}/files/${uploadedFile.id}/permissions`,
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
    const permissionError = await permissionResponse.json();
    console.error("Google Drive sharing failed:", permissionError);
    throw new Error("The image uploaded, but public viewing could not be enabled.");
  }

  return {
    id: uploadedFile.id as string,
    url: `https://drive.google.com/uc?export=view&id=${uploadedFile.id}`,
  };
}
