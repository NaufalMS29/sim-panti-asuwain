import { prisma } from "@/lib/prisma";
import { CmsStrukturDTO } from "../types/cms.types";
import { CmsStrukturInput } from "../schemas/struktur.schema";

export async function getAllCmsStruktur(): Promise<CmsStrukturDTO[]> {
  return prisma.cms_struktur_organisasi.findMany({
    orderBy: [{ urutan: "asc" }, { id_struktur: "asc" }],
  });
}

export async function getCmsStrukturById(
  id: number,
): Promise<CmsStrukturDTO | null> {
  return prisma.cms_struktur_organisasi.findUnique({
    where: { id_struktur: id },
  });
}

export async function createCmsStruktur(
  input: CmsStrukturInput,
  fotoPath?: string,
): Promise<CmsStrukturDTO> {
  return prisma.cms_struktur_organisasi.create({
    data: {
      nama_pengurus: input.nama_pengurus,
      jabatan: input.jabatan,
      urutan: input.urutan,
      foto: fotoPath ?? null,
    },
  });
}

export async function updateCmsStruktur(
  id: number,
  input: CmsStrukturInput,
  newFotoPath?: string,
): Promise<CmsStrukturDTO> {
  return prisma.cms_struktur_organisasi.update({
    where: { id_struktur: id },
    data: {
      nama_pengurus: input.nama_pengurus,
      jabatan: input.jabatan,
      urutan: input.urutan,
      ...(newFotoPath ? { foto: newFotoPath } : {}),
    },
  });
}

export async function deleteCmsStruktur(id: number): Promise<void> {
  await prisma.cms_struktur_organisasi.delete({
    where: { id_struktur: id },
  });
}
