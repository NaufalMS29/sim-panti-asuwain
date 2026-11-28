import { mkdir, stat, unlink, writeFile } from "node:fs/promises";
import { randomBytes } from "node:crypto";
import { JenisBerkas } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { AnakBerkasDetail, OwnBerkasSummary } from "../types/berkas-anak.types";
import {
  BERKAS_ANAK_STORAGE_DIR,
  BERKAS_ANAK_STORAGE_KEY_PREFIX,
  getBerkasAnakAccessUrl,
  resolveBerkasAnakStorageFile,
} from "../utils/berkas-storage.utils";

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
]);
const EXTENSION_BY_MIME_TYPE: Record<string, string> = {
  "application/pdf": ".pdf",
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

function isMissingFile(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "ENOENT"
  );
}

function formatDateIndo(dateVal: Date | string): string {
  const d = new Date(dateVal);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
}

export async function getAnakWithBerkas(
  id_anak: number,
): Promise<AnakBerkasDetail | null> {
  const anak = await prisma.anak_panti.findUnique({
    where: { id_anak },
    include: {
      berkas_anak: {
        orderBy: { id_berkas: "desc" },
      },
      alumni: {
        select: {
          id_alumni: true,
          tahun_lulus: true,
        },
      },
    },
  });

  if (!anak) return null;

  return {
    id_anak: anak.id_anak,
    nama_anak: anak.nama_anak,
    nik: anak.nik,
    tempat_lahir: anak.tempat_lahir,
    tanggal_lahir: formatDateIndo(anak.tanggal_lahir),
    jenis_kelamin: String(anak.jenis_kelamin),
    status_anak: String(anak.status_anak),
    tanggal_masuk: formatDateIndo(anak.tanggal_masuk),
    berkas: anak.berkas_anak.map((b) => ({
      id_berkas: b.id_berkas,
      id_anak: b.id_anak,
      jenis_berkas: String(b.jenis_berkas),
      nama_file: b.nama_berkas,
      file_url: getBerkasAnakAccessUrl(b.id_berkas),
      mime_type: resolveBerkasAnakStorageFile(b.file_path).contentType,
      uploaded_at: formatDateIndo(b.uploaded_at),
    })),
    alumni: anak.alumni
      ? {
          id_alumni: anak.alumni.id_alumni,
          tahun_lulus: anak.alumni.tahun_lulus,
        }
      : null,
  };
}

export async function getOwnBerkasByUserId(
  id_user: number,
): Promise<OwnBerkasSummary | null> {
  const anak = await prisma.anak_panti.findUnique({
    where: { id_user },
    include: {
      berkas_anak: {
        orderBy: { id_berkas: "desc" },
      },
      alumni: {
        select: {
          id_alumni: true,
          tahun_lulus: true,
        },
      },
    },
  });

  if (!anak) return null;

  return {
    id_anak: anak.id_anak,
    nama_anak: anak.nama_anak,
    nik: anak.nik,
    status_anak: String(anak.status_anak),
    is_alumni: Boolean(anak.alumni),
    tahun_lulus: anak.alumni?.tahun_lulus ?? null,
    berkas: anak.berkas_anak.map((b) => ({
      id_berkas: b.id_berkas,
      id_anak: b.id_anak,
      jenis_berkas: String(b.jenis_berkas),
      nama_file: b.nama_berkas,
      file_url: getBerkasAnakAccessUrl(b.id_berkas),
      mime_type: resolveBerkasAnakStorageFile(b.file_path).contentType,
      uploaded_at: formatDateIndo(b.uploaded_at),
    })),
  };
}

export async function uploadBerkasAnakRecord(params: {
  id_anak: number;
  jenis_berkas: string;
  customNamaFile?: string;
  file: File;
}) {
  const { id_anak, jenis_berkas, customNamaFile, file } = params;

  const validJenisList = Object.values(JenisBerkas) as string[];
  if (!validJenisList.includes(jenis_berkas)) {
    throw new Error("Kategori jenis berkas tidak valid.");
  }

  const anak = await prisma.anak_panti.findUnique({
    where: { id_anak },
    select: { id_anak: true },
  });
  if (!anak) {
    throw new Error("Data anak panti tidak ditemukan.");
  }

  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error(
      "Format file tidak didukung. Gunakan PDF, JPG, PNG, atau WEBP.",
    );
  }

  if (file.size <= 0 || file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("Ukuran file wajib antara 1 KB hingga maksimal 5 MB.");
  }

  const extension = EXTENSION_BY_MIME_TYPE[file.type];
  if (!extension) {
    throw new Error("Format file tidak didukung.");
  }

  await mkdir(BERKAS_ANAK_STORAGE_DIR, { recursive: true });

  const storedFileName = `anak-${id_anak}-${Date.now()}-${randomBytes(8).toString("hex")}${extension}`;
  const storageKey = `${BERKAS_ANAK_STORAGE_KEY_PREFIX}${storedFileName}`;
  const { absolutePath: diskPath } =
    resolveBerkasAnakStorageFile(storageKey);
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(diskPath, buffer);

  const displayNamaBerkas =
    customNamaFile && customNamaFile.trim() !== ""
      ? customNamaFile.trim()
      : file.name;

  await prisma.berkas_anak.create({
    data: {
      id_anak,
      jenis_berkas: jenis_berkas as JenisBerkas,
      nama_berkas: displayNamaBerkas,
      file_path: storageKey,
    },
  });
}

export async function deleteBerkasAnakRecord(id_berkas: number) {
  const berkas = await prisma.berkas_anak.findUnique({
    where: { id_berkas },
  });

  if (!berkas) {
    throw new Error("Berkas dokumen tidak ditemukan.");
  }

  const { absolutePath } = resolveBerkasAnakStorageFile(berkas.file_path);
  let fileStat;
  try {
    fileStat = await stat(absolutePath);
  } catch (error) {
    if (isMissingFile(error)) {
      throw new Error(
        "File berkas tidak ditemukan di penyimpanan privat. Jalankan migrasi berkas lama sebelum menghapusnya.",
      );
    }
    throw error;
  }
  if (!fileStat.isFile()) {
    throw new Error("File berkas anak tidak valid.");
  }

  await prisma.berkas_anak.delete({ where: { id_berkas } });
  await unlink(absolutePath);

  return berkas.id_anak;
}
