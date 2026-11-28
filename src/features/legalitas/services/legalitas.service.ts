import { prisma } from "@/lib/prisma";
import { DokumenLegalitasDTO } from "../types/legalitas.types";
import { LegalitasFormInput } from "../schemas/legalitas.schema";

function toDateOnlyString(date: Date | null): string | null {
  if (!date) return null;
  return date.toISOString().split("T")[0];
}

function mapToDTO(row: {
  id_legalitas: number;
  nama_dokumen: string;
  nomor_dokumen: string;
  penerbit: string;
  tanggal_terbit: Date | null;
  tanggal_berlaku: Date | null;
  file_path: string;
  created_at: Date;
}): DokumenLegalitasDTO {
  return {
    id_legalitas: row.id_legalitas,
    nama_dokumen: row.nama_dokumen,
    nomor_dokumen: row.nomor_dokumen,
    penerbit: row.penerbit,
    tanggal_terbit: toDateOnlyString(row.tanggal_terbit),
    tanggal_berlaku: toDateOnlyString(row.tanggal_berlaku),
    file_path: row.file_path,
    created_at: row.created_at.toISOString(),
  };
}

export async function getAllDokumenLegalitas(): Promise<DokumenLegalitasDTO[]> {
  const rows = await prisma.dokumen_legalitas.findMany({
    orderBy: { created_at: "desc" },
  });
  return rows.map(mapToDTO);
}

export async function getDokumenLegalitasById(
  id: number,
): Promise<DokumenLegalitasDTO | null> {
  const row = await prisma.dokumen_legalitas.findUnique({
    where: { id_legalitas: id },
  });
  return row ? mapToDTO(row) : null;
}

export async function createDokumenLegalitas(
  input: LegalitasFormInput,
  filePath: string,
): Promise<DokumenLegalitasDTO> {
  const created = await prisma.dokumen_legalitas.create({
    data: {
      nama_dokumen: input.nama_dokumen,
      nomor_dokumen: input.nomor_dokumen,
      penerbit: input.penerbit,
      tanggal_terbit: input.tanggal_terbit
        ? new Date(`${input.tanggal_terbit}T00:00:00.000Z`)
        : null,
      tanggal_berlaku: input.tanggal_berlaku
        ? new Date(`${input.tanggal_berlaku}T00:00:00.000Z`)
        : null,
      file_path: filePath,
    },
  });
  return mapToDTO(created);
}

export async function updateDokumenLegalitas(
  id: number,
  input: LegalitasFormInput,
  newFilePath?: string,
): Promise<DokumenLegalitasDTO> {
  const updated = await prisma.dokumen_legalitas.update({
    where: { id_legalitas: id },
    data: {
      nama_dokumen: input.nama_dokumen,
      nomor_dokumen: input.nomor_dokumen,
      penerbit: input.penerbit,
      tanggal_terbit: input.tanggal_terbit
        ? new Date(`${input.tanggal_terbit}T00:00:00.000Z`)
        : null,
      tanggal_berlaku: input.tanggal_berlaku
        ? new Date(`${input.tanggal_berlaku}T00:00:00.000Z`)
        : null,
      ...(newFilePath ? { file_path: newFilePath } : {}),
    },
  });
  return mapToDTO(updated);
}

export async function deleteDokumenLegalitas(id: number): Promise<void> {
  await prisma.dokumen_legalitas.delete({
    where: { id_legalitas: id },
  });
}
