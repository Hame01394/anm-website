
import { NextResponse } from "next/server";
import { requireNewsroomAdmin } from "@/lib/require-newsroom-admin";
import { uploadImageToGoogleDrive } from "@/lib/google-drive";


const MAX_FILE_SIZE = 5 * 1024 * 1024;

const allowedTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

export async function POST(request: Request) {
  try {
    await requireNewsroomAdmin(request.headers);

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please select an image." },
        { status: 400 }
      );
    }

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WebP and GIF images are allowed." },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Each image must be 5 MB or smaller." },
        { status: 400 }
      );
    }

    const uploaded = await uploadImageToGoogleDrive(file);

    return NextResponse.json({
      success: true,
      url: uploaded.url,
      fileId: uploaded.id,
    });
  } catch (error) {
    console.error("Media photo upload failed:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to upload the event photo.",
      },
      { status: 500 }
    );
  }
}
