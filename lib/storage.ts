import { getSupabaseClient, STORAGE_BUCKETS, StorageBucket, createServerClient } from "./supabase";

// Re-export for convenience
export { STORAGE_BUCKETS, type StorageBucket };

// ============================================
// File Validation
// ============================================

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_PHOTOS_PER_ROOM = 10;

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateImageFile(file: File): ValidationResult {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: `Invalid file type: ${file.type}. Allowed types: JPG, PNG, WebP, HEIC`,
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
    return {
      valid: false,
      error: `File too large: ${sizeMB}MB. Maximum size: 10MB`,
    };
  }

  return { valid: true };
}

export function validateImageFiles(files: File[]): ValidationResult {
  if (files.length > MAX_PHOTOS_PER_ROOM) {
    return {
      valid: false,
      error: `Too many files: ${files.length}. Maximum: ${MAX_PHOTOS_PER_ROOM} photos per room`,
    };
  }

  for (const file of files) {
    const result = validateImageFile(file);
    if (!result.valid) {
      return result;
    }
  }

  return { valid: true };
}

// ============================================
// Upload Functions
// ============================================

export interface UploadResult {
  success: boolean;
  url?: string;
  path?: string;
  error?: string;
}

/**
 * Generate a unique file path for storage
 */
function generateFilePath(
  bucket: StorageBucket,
  projectId: string,
  roomId: string,
  filename: string
): string {
  const timestamp = Date.now();
  const sanitizedFilename = filename.replace(/[^a-zA-Z0-9.-]/g, "_");
  const extension = sanitizedFilename.split(".").pop() || "jpg";
  const uniqueName = `${timestamp}-${Math.random().toString(36).substring(7)}.${extension}`;

  return `${projectId}/${roomId}/${uniqueName}`;
}

/**
 * Upload a single file to storage
 */
export async function uploadFile(
  bucket: StorageBucket,
  projectId: string,
  roomId: string,
  file: File
): Promise<UploadResult> {
  // Validate file
  const validation = validateImageFile(file);
  if (!validation.valid) {
    return { success: false, error: validation.error };
  }

  try {
    const path = generateFilePath(bucket, projectId, roomId, file.name);

    const { data, error } = await getSupabaseClient().storage.from(bucket).upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });

    if (error) {
      console.error("Upload error:", error);
      return { success: false, error: error.message };
    }

    // Get public URL
    const { data: urlData } = getSupabaseClient().storage.from(bucket).getPublicUrl(data.path);

    return {
      success: true,
      url: urlData.publicUrl,
      path: data.path,
    };
  } catch (err) {
    console.error("Upload exception:", err);
    return { success: false, error: "Failed to upload file" };
  }
}

/**
 * Upload multiple files to storage
 */
export async function uploadFiles(
  bucket: StorageBucket,
  projectId: string,
  roomId: string,
  files: File[]
): Promise<{ success: boolean; urls: string[]; errors: string[] }> {
  // Validate all files first
  const validation = validateImageFiles(files);
  if (!validation.valid) {
    return { success: false, urls: [], errors: [validation.error!] };
  }

  const results = await Promise.all(
    files.map((file) => uploadFile(bucket, projectId, roomId, file))
  );

  const urls: string[] = [];
  const errors: string[] = [];

  for (const result of results) {
    if (result.success && result.url) {
      urls.push(result.url);
    } else if (result.error) {
      errors.push(result.error);
    }
  }

  return {
    success: errors.length === 0,
    urls,
    errors,
  };
}

// ============================================
// Server-side Upload Functions
// ============================================

/**
 * Upload a file from a buffer (server-side)
 */
export async function uploadFileFromBuffer(
  bucket: StorageBucket,
  path: string,
  buffer: Buffer,
  contentType: string
): Promise<UploadResult> {
  try {
    const serverClient = createServerClient();

    const { data, error } = await serverClient.storage.from(bucket).upload(path, buffer, {
      contentType,
      cacheControl: "3600",
      upsert: true,
    });

    if (error) {
      console.error("Server upload error:", error);
      return { success: false, error: error.message };
    }

    const { data: urlData } = serverClient.storage.from(bucket).getPublicUrl(data.path);

    return {
      success: true,
      url: urlData.publicUrl,
      path: data.path,
    };
  } catch (err) {
    console.error("Server upload exception:", err);
    return { success: false, error: "Failed to upload file" };
  }
}

/**
 * Upload a rendered image from URL (server-side)
 */
export async function uploadFromUrl(
  bucket: StorageBucket,
  projectId: string,
  roomId: string,
  imageUrl: string,
  filename: string
): Promise<UploadResult> {
  try {
    // Fetch the image
    const response = await fetch(imageUrl);
    if (!response.ok) {
      return { success: false, error: `Failed to fetch image: ${response.status}` };
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    const contentType = response.headers.get("content-type") || "image/png";
    const path = generateFilePath(bucket, projectId, roomId, filename);

    return uploadFileFromBuffer(bucket, path, buffer, contentType);
  } catch (err) {
    console.error("Upload from URL exception:", err);
    return { success: false, error: "Failed to upload from URL" };
  }
}

// ============================================
// Delete Functions
// ============================================

/**
 * Delete a file from storage
 */
export async function deleteFile(
  bucket: StorageBucket,
  path: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await getSupabaseClient().storage.from(bucket).remove([path]);

    if (error) {
      console.error("Delete error:", error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err) {
    console.error("Delete exception:", err);
    return { success: false, error: "Failed to delete file" };
  }
}

/**
 * Delete multiple files from storage
 */
export async function deleteFiles(
  bucket: StorageBucket,
  paths: string[]
): Promise<{ success: boolean; error?: string }> {
  if (paths.length === 0) {
    return { success: true };
  }

  try {
    const { error } = await getSupabaseClient().storage.from(bucket).remove(paths);

    if (error) {
      console.error("Delete files error:", error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err) {
    console.error("Delete files exception:", err);
    return { success: false, error: "Failed to delete files" };
  }
}

/**
 * Delete all files in a project folder (server-side)
 */
export async function deleteProjectFiles(
  bucket: StorageBucket,
  projectId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const serverClient = createServerClient();

    // List all files in project folder
    const { data: files, error: listError } = await serverClient.storage
      .from(bucket)
      .list(projectId, { limit: 1000 });

    if (listError) {
      console.error("List files error:", listError);
      return { success: false, error: listError.message };
    }

    if (!files || files.length === 0) {
      return { success: true };
    }

    // Get all file paths (including nested)
    const paths = files.map((file) => `${projectId}/${file.name}`);

    const { error: deleteError } = await serverClient.storage.from(bucket).remove(paths);

    if (deleteError) {
      console.error("Delete project files error:", deleteError);
      return { success: false, error: deleteError.message };
    }

    return { success: true };
  } catch (err) {
    console.error("Delete project files exception:", err);
    return { success: false, error: "Failed to delete project files" };
  }
}

// ============================================
// URL Helpers
// ============================================

/**
 * Get a signed URL for temporary access (useful for private buckets)
 */
export async function getSignedUrl(
  bucket: StorageBucket,
  path: string,
  expiresIn: number = 3600
): Promise<{ url?: string; error?: string }> {
  try {
    const { data, error } = await getSupabaseClient().storage
      .from(bucket)
      .createSignedUrl(path, expiresIn);

    if (error) {
      return { error: error.message };
    }

    return { url: data.signedUrl };
  } catch (err) {
    console.error("Signed URL exception:", err);
    return { error: "Failed to create signed URL" };
  }
}

/**
 * Extract path from a public URL
 */
export function extractPathFromUrl(url: string, bucket: StorageBucket): string | null {
  try {
    const urlObj = new URL(url);
    const pathMatch = urlObj.pathname.match(new RegExp(`/storage/v1/object/public/${bucket}/(.+)`));
    return pathMatch ? pathMatch[1] : null;
  } catch {
    return null;
  }
}

// ============================================
// Bucket Setup (for initialization)
// ============================================

/**
 * Create storage buckets if they don't exist (admin operation)
 * This should be run during app initialization or via a setup script
 */
export async function ensureBucketsExist(): Promise<void> {
  const serverClient = createServerClient();

  const buckets = [
    { name: STORAGE_BUCKETS.DESIGN_PHOTOS, public: true },
    { name: STORAGE_BUCKETS.DESIGN_RENDERS, public: true },
    { name: STORAGE_BUCKETS.FINISH_SCHEDULES, public: false }, // PDFs should be private
  ];

  for (const bucket of buckets) {
    const { error } = await serverClient.storage.createBucket(bucket.name, {
      public: bucket.public,
      fileSizeLimit: MAX_FILE_SIZE,
      allowedMimeTypes: bucket.name === STORAGE_BUCKETS.FINISH_SCHEDULES
        ? ["application/pdf"]
        : ALLOWED_IMAGE_TYPES,
    });

    if (error && !error.message.includes("already exists")) {
      console.error(`Failed to create bucket ${bucket.name}:`, error);
    }
  }
}
