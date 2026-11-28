import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

export type UploadFolder =
  | "berkas-anak"
  | "bukti-donasi"
  | "nota-kas"
  | "kegiatan"
  | "legalitas"
  | "cms"
  | "struktur";

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

const ALLOWED_DOC_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
]);

export async function saveUploadedFile(
  file: File,
  folder: UploadFolder,
  options?: { allowPdf?: boolean; maxSizeMb?: number },
): Promise<string> {
  if (!file || file.size === 0) {
    throw new Error("File unggahan tidak valid atau kosong.");
  }

  if (options?.maxSizeMb) {
    const maxBytes = options.maxSizeMb * 1024 * 1024;
    if (file.size > maxBytes) {
      throw new Error(
        `Ukuran file melebihi batas maksimal ${options.maxSizeMb} MB.`,
      );
    }
  }

  if (options?.allowPdf !== undefined) {
    const allowedSet = options.allowPdf
      ? ALLOWED_DOC_TYPES
      : ALLOWED_IMAGE_TYPES;
    if (!allowedSet.has(file.type)) {
      throw new Error(
        options.allowPdf
          ? "Format file harus berupa PDF, JPG, atau PNG."
          : "Format gambar harus berupa JPG, PNG, atau WebP.",
      );
    }
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const ext = path.extname(file.name).toLowerCase() || ".bin";
  const uniqueName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
  const uploadDir = path.join(process.cwd(), "public", "uploads", folder);

  await fs.mkdir(uploadDir, { recursive: true });
  await fs.writeFile(path.join(uploadDir, uniqueName), buffer);

  return `/uploads/${folder}/${uniqueName}`;
}

export async function deleteUploadedFile(
  publicPath: string | null | undefined,
) {
  if (!publicPath || !publicPath.startsWith("/uploads/")) return;

  const relativePath = publicPath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", relativePath);
  try {
    await fs.unlink(fullPath);
  } catch {
    // Abaikan jika file fisik sudah tidak ada
  }
}
