import path from "node:path";

export const BERKAS_ANAK_STORAGE_DIR = path.join(
  process.cwd(),
  "private-uploads",
  "berkas-anak",
);

export const BERKAS_ANAK_STORAGE_KEY_PREFIX = "/uploads/berkas-anak/";

const MIME_TYPES_BY_EXTENSION: Record<string, string> = {
  ".pdf": "application/pdf",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".jpe": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

export function resolveBerkasAnakStorageFile(storageKey: string): {
  fileName: string;
  absolutePath: string;
  contentType: string;
} {
  if (!storageKey.startsWith(BERKAS_ANAK_STORAGE_KEY_PREFIX)) {
    throw new Error("Lokasi berkas anak tidak valid.");
  }

  const fileName = storageKey.slice(BERKAS_ANAK_STORAGE_KEY_PREFIX.length);
  if (
    !fileName ||
    fileName === "." ||
    fileName === ".." ||
    fileName.includes("/") ||
    fileName.includes("\\") ||
    fileName.includes("\0") ||
    path.basename(fileName) !== fileName
  ) {
    throw new Error("Nama berkas anak tidak valid.");
  }

  const contentType = MIME_TYPES_BY_EXTENSION[path.extname(fileName).toLowerCase()];
  if (!contentType) {
    throw new Error("Format berkas anak tidak didukung.");
  }

  const root = path.resolve(BERKAS_ANAK_STORAGE_DIR);
  const absolutePath = path.resolve(root, fileName);
  const relativePath = path.relative(root, absolutePath);
  if (
    !relativePath ||
    relativePath.startsWith(`..${path.sep}`) ||
    relativePath === ".." ||
    path.isAbsolute(relativePath)
  ) {
    throw new Error("Lokasi berkas anak tidak valid.");
  }

  return { fileName, absolutePath, contentType };
}

export function getBerkasAnakAccessUrl(idBerkas: number): string {
  if (!Number.isSafeInteger(idBerkas) || idBerkas <= 0) {
    throw new Error("ID berkas anak tidak valid.");
  }

  return `/api/berkas-anak/${idBerkas}`;
}
