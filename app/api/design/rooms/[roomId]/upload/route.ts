import { NextRequest, NextResponse } from "next/server";
import { uploadFileFromBuffer, STORAGE_BUCKETS } from "@/lib/storage";

// Allowed image MIME types
const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_FILES = 10;

interface UploadContext {
  params: Promise<{ roomId: string }>;
}

export async function POST(request: NextRequest, context: UploadContext) {
  try {
    const { roomId } = await context.params;

    if (!roomId) {
      return NextResponse.json(
        { success: false, error: "Room ID is required" },
        { status: 400 }
      );
    }

    // Get project ID from query params
    const projectId = request.nextUrl.searchParams.get("projectId");
    if (!projectId) {
      return NextResponse.json(
        { success: false, error: "Project ID is required" },
        { status: 400 }
      );
    }

    // Parse multipart form data
    const formData = await request.formData();
    const files = formData.getAll("photos") as File[];

    if (!files || files.length === 0) {
      return NextResponse.json(
        { success: false, error: "No files provided" },
        { status: 400 }
      );
    }

    if (files.length > MAX_FILES) {
      return NextResponse.json(
        { success: false, error: `Maximum ${MAX_FILES} files allowed` },
        { status: 400 }
      );
    }

    // Validate and upload each file
    const uploadedUrls: string[] = [];
    const errors: string[] = [];

    for (const file of files) {
      // Validate file type
      if (!ALLOWED_TYPES.includes(file.type)) {
        errors.push(`Invalid file type: ${file.name} (${file.type})`);
        continue;
      }

      // Validate file size
      if (file.size > MAX_FILE_SIZE) {
        const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
        errors.push(`File too large: ${file.name} (${sizeMB}MB)`);
        continue;
      }

      // Convert File to Buffer
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // Generate unique path
      const timestamp = Date.now();
      const randomId = Math.random().toString(36).substring(7);
      const extension = file.name.split(".").pop() || "jpg";
      const path = `${projectId}/${roomId}/${timestamp}-${randomId}.${extension}`;

      // Upload to Supabase
      const result = await uploadFileFromBuffer(
        STORAGE_BUCKETS.DESIGN_PHOTOS,
        path,
        buffer,
        file.type
      );

      if (result.success && result.url) {
        uploadedUrls.push(result.url);
      } else {
        errors.push(`Failed to upload ${file.name}: ${result.error}`);
      }
    }

    // Return results
    if (uploadedUrls.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "All uploads failed",
          errors,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      urls: uploadedUrls,
      uploadedCount: uploadedUrls.length,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process upload" },
      { status: 500 }
    );
  }
}
