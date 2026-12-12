import crypto from "crypto";
import fs from "fs";
import path from "path";
import {
  getStorageBucket,
  getSupabaseAdmin,
  isSupabaseStorageConfigured,
} from "./supabase";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

function hasValidMagicBytes(buffer: Buffer, mime: string): boolean {
  if (buffer.length < 12) return false;
  if (mime === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mime === "image/png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mime === "image/gif") {
    return (
      buffer[0] === 0x47 &&
      buffer[1] === 0x49 &&
      buffer[2] === 0x46 &&
      buffer[3] === 0x38
    );
  }
  if (mime === "image/webp") {
    return (
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  return false;
}

async function saveToSupabase(
  buffer: Buffer,
  mime: string,
  folder: "references" | "categories" | "portfolio",
  safeName: string
): Promise<{ url: string; filename: string }> {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    throw new Error("Supabase Storage is not configured.");
  }

  const bucket = getStorageBucket();
  const objectPath = `${folder}/${safeName}`;

  const { error } = await supabase.storage.from(bucket).upload(objectPath, buffer, {
    contentType: mime,
    upsert: false,
    cacheControl: "3600",
  });

  if (error) {
    throw new Error(`Image upload failed: ${error.message}`);
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(objectPath);
  return { url: data.publicUrl, filename: safeName };
}

function saveToLocalDisk(
  buffer: Buffer,
  folder: "references" | "categories" | "portfolio",
  safeName: string
): { url: string; filename: string } {
  const uploadDir = path.join(process.cwd(), "public", "uploads", folder);
  fs.mkdirSync(uploadDir, { recursive: true });
  fs.writeFileSync(path.join(uploadDir, safeName), buffer);
  return {
    url: `/uploads/${folder}/${safeName}`,
    filename: safeName,
  };
}

/**
 * Saves an uploaded image.
 *
 * - When NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are set → Supabase Storage
 * - Otherwise → local public/uploads (fine for npm run dev)
 */
export async function saveUploadedImage(
  file: Blob & { name?: string },
  folder: "references" | "categories" | "portfolio" = "references"
): Promise<{ url: string; filename: string }> {
  const ext = ALLOWED_TYPES[file.type];
  if (!ext) {
    throw new Error(
      "Unsupported file type. Please upload a JPG, PNG, WebP, or GIF image."
    );
  }

  if (file.size <= 0 || file.size > MAX_FILE_SIZE) {
    throw new Error("Image must be smaller than 5 MB.");
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (!hasValidMagicBytes(buffer, file.type)) {
    throw new Error("File contents do not match a valid image format.");
  }

  const safeName = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${ext}`;

  if (isSupabaseStorageConfigured()) {
    return saveToSupabase(buffer, file.type, folder, safeName);
  }

  return saveToLocalDisk(buffer, folder, safeName);
}
