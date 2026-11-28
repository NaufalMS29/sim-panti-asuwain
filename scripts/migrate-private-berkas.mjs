import "dotenv/config";
import { createHash } from "node:crypto";
import { constants } from "node:fs";
import {
  copyFile,
  lstat,
  mkdir,
  readFile,
  readdir,
  unlink,
} from "node:fs/promises";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const LEGACY_KEY_PREFIX = "/uploads/berkas-anak/";
const LEGACY_DIR = path.resolve(process.cwd(), "public", "uploads", "berkas-anak");
const PRIVATE_DIR = path.resolve(process.cwd(), "private-uploads", "berkas-anak");
const args = new Set(process.argv.slice(2));
const allowedArgs = new Set(["--dry-run", "--apply", "--confirm", "--help"]);
const unknownArgs = [...args].filter((arg) => !allowedArgs.has(arg));

if (unknownArgs.length > 0) {
  console.error(`Argumen tidak dikenal: ${unknownArgs.join(", ")}`);
  process.exit(1);
}

if (args.has("--help")) {
  console.log(
    "Dry-run (default): npm run migrate:private-berkas\n" +
      "Terapkan setelah backup: npm run migrate:private-berkas -- --apply --confirm",
  );
  process.exit(0);
}

const apply = args.has("--apply");
if (apply && args.has("--dry-run")) {
  console.error("Pilih salah satu: --dry-run atau --apply.");
  process.exit(1);
}
if (apply && !args.has("--confirm")) {
  console.error("Mode --apply memerlukan konfirmasi eksplisit --confirm.");
  process.exit(1);
}
if (!apply && args.has("--confirm")) {
  console.error("Gunakan --confirm hanya bersama --apply.");
  process.exit(1);
}

const prisma = new PrismaClient();
let failures = 0;
let completed = 0;

function isMissing(error) {
  return error && typeof error === "object" && error.code === "ENOENT";
}

function getSafeFileName(storageKey) {
  if (!storageKey.startsWith(LEGACY_KEY_PREFIX)) {
    throw new Error("Kunci file tidak memakai prefix legacy yang diharapkan.");
  }

  const fileName = storageKey.slice(LEGACY_KEY_PREFIX.length);
  if (
    !fileName ||
    fileName === "." ||
    fileName === ".." ||
    fileName.includes("/") ||
    fileName.includes("\\") ||
    fileName.includes("\0") ||
    path.basename(fileName) !== fileName
  ) {
    throw new Error("Nama file tidak aman.");
  }
  return fileName;
}

async function getEntry(filePath) {
  try {
    const details = await lstat(filePath);
    if (!details.isFile() || details.isSymbolicLink()) {
      throw new Error("Sumber/tujuan harus berupa file biasa, bukan symlink.");
    }
    return details;
  } catch (error) {
    if (isMissing(error)) return null;
    throw error;
  }
}

async function sha256(filePath) {
  const contents = await readFile(filePath);
  return createHash("sha256").update(contents).digest("hex");
}

async function migrateOne(fileName, sourcePath) {
  const safeName = getSafeFileName(`${LEGACY_KEY_PREFIX}${fileName}`);
  const destinationPath = path.resolve(PRIVATE_DIR, safeName);
  if (path.dirname(destinationPath) !== PRIVATE_DIR) {
    throw new Error("Tujuan migrasi keluar dari direktori privat.");
  }

  const source = await getEntry(sourcePath);
  const destination = await getEntry(destinationPath);

  if (!source && !destination) {
    throw new Error("File tidak ditemukan di sumber maupun tujuan.");
  }

  if (destination) {
    if (source && (await sha256(sourcePath)) !== (await sha256(destinationPath))) {
      throw new Error("File tujuan sudah ada tetapi hash berbeda; sumber dipertahankan.");
    }

    if (apply && source) {
      await unlink(sourcePath);
      console.log(`Dipindahkan: ${safeName} (tujuan terverifikasi)`);
    } else {
      console.log(
        source
          ? `DRY-RUN: akan menghapus sumber setelah tujuan terverifikasi: ${safeName}`
          : `Sudah privat: ${safeName}`,
      );
    }
    completed += 1;
    return;
  }

  if (!source) {
    throw new Error("File sumber tidak ditemukan.");
  }

  if (!apply) {
    console.log(`DRY-RUN: akan menyalin dan memverifikasi: ${safeName}`);
    completed += 1;
    return;
  }

  await copyFile(sourcePath, destinationPath, constants.COPYFILE_EXCL);
  const [sourceHash, destinationHash, sourceStat, destinationStat] =
    await Promise.all([
      sha256(sourcePath),
      sha256(destinationPath),
      lstat(sourcePath),
      lstat(destinationPath),
    ]);

  if (
    sourceStat.size !== destinationStat.size ||
    sourceHash !== destinationHash
  ) {
    throw new Error("Verifikasi salinan gagal; file sumber tidak dihapus.");
  }

  await unlink(sourcePath);
  console.log(`Dipindahkan dan diverifikasi: ${safeName}`);
  completed += 1;
}

async function main() {
  if (apply) {
    await mkdir(PRIVATE_DIR, { recursive: true });
  }

  const records = await prisma.berkas_anak.findMany({
    select: { file_path: true },
  });
  const recordNames = new Set();

  for (const record of records) {
    try {
      const fileName = getSafeFileName(record.file_path);
      recordNames.add(fileName);
      await migrateOne(fileName, path.join(LEGACY_DIR, fileName));
    } catch (error) {
      failures += 1;
      console.error(`Gagal memproses record berkas: ${String(error)}`);
    }
  }

  let legacyEntries = [];
  try {
    legacyEntries = await readdir(LEGACY_DIR, { withFileTypes: true });
  } catch (error) {
    if (!isMissing(error)) throw error;
  }

  for (const entry of legacyEntries) {
    if (recordNames.has(entry.name)) continue;
    try {
      if (!entry.isFile() || entry.isSymbolicLink()) {
        throw new Error("Entri legacy bukan file biasa; tidak dipindahkan.");
      }
      await migrateOne(entry.name, path.join(LEGACY_DIR, entry.name));
    } catch (error) {
      failures += 1;
      console.error(`Gagal memproses file legacy ${entry.name}: ${String(error)}`);
    }
  }

  console.log(
    `${apply ? "Migrasi" : "Dry-run"} selesai: ${completed} file diproses, ${failures} kegagalan.`,
  );
  if (failures > 0) process.exitCode = 1;
}

main()
  .catch((error) => {
    console.error("Migrasi berkas privat gagal.", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
