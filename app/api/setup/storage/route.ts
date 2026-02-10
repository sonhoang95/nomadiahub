import { NextResponse } from "next/server";
import { createServerClient, STORAGE_BUCKETS } from "@/lib/supabase";

// POST /api/setup/storage - Create storage buckets
export async function POST() {
  try {
    const serverClient = createServerClient();

    const ALLOWED_IMAGE_TYPES = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/heic",
      "image/heif",
    ];

    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

    const buckets = [
      { name: STORAGE_BUCKETS.DESIGN_PHOTOS, public: true, mimeTypes: ALLOWED_IMAGE_TYPES },
      { name: STORAGE_BUCKETS.DESIGN_RENDERS, public: true, mimeTypes: ALLOWED_IMAGE_TYPES },
      { name: STORAGE_BUCKETS.FINISH_SCHEDULES, public: false, mimeTypes: ["application/pdf"] },
    ];

    const results: { bucket: string; status: string; error?: string }[] = [];

    for (const bucket of buckets) {
      // First check if bucket exists
      const { data: existingBuckets } = await serverClient.storage.listBuckets();
      const bucketExists = existingBuckets?.some((b) => b.name === bucket.name);

      if (bucketExists) {
        results.push({ bucket: bucket.name, status: "exists" });
        continue;
      }

      // Create bucket
      const { error } = await serverClient.storage.createBucket(bucket.name, {
        public: bucket.public,
        fileSizeLimit: MAX_FILE_SIZE,
        allowedMimeTypes: bucket.mimeTypes,
      });

      if (error) {
        results.push({ bucket: bucket.name, status: "error", error: error.message });
      } else {
        results.push({ bucket: bucket.name, status: "created" });
      }
    }

    return NextResponse.json({
      success: true,
      message: "Storage setup complete",
      results,
    });
  } catch (error) {
    console.error("Storage setup error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to setup storage" },
      { status: 500 }
    );
  }
}

// GET /api/setup/storage - Check bucket status
export async function GET() {
  try {
    const serverClient = createServerClient();

    const { data: buckets, error } = await serverClient.storage.listBuckets();

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    const requiredBuckets = Object.values(STORAGE_BUCKETS);
    const existingBucketNames = buckets?.map((b) => b.name) || [];

    const status = requiredBuckets.map((name) => ({
      bucket: name,
      exists: existingBucketNames.includes(name),
    }));

    const allExist = status.every((s) => s.exists);

    return NextResponse.json({
      success: true,
      allBucketsExist: allExist,
      buckets: status,
    });
  } catch (error) {
    console.error("Storage check error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to check storage" },
      { status: 500 }
    );
  }
}
