import crypto from "crypto";
import { KategoriKonten } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { CmsKegiatanDTO } from "../types/kegiatan.types";
import { KegiatanFormInput } from "../schemas/kegiatan.schema";

function buildUniqueSlug(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 180);
  const suffix = crypto.randomBytes(2).toString("hex");
  return `${base || "konten"}-${suffix}`;
}

function mapToDTO(row: {
  id_kegiatan: number;
  kategori: KategoriKonten;
  judul_kegiatan: string;
  slug: string;
  isi_berita: string;
  foto_banner: string | null;
  tanggal_pelaksanaan: Date;
  created_at: Date;
  updated_at: Date;
}): CmsKegiatanDTO {
  return {
    id_kegiatan: row.id_kegiatan,
    kategori: row.kategori,
    judul_kegiatan: row.judul_kegiatan,
    slug: row.slug,
    isi_berita: row.isi_berita,
    foto_banner: row.foto_banner,
    tanggal_pelaksanaan: row.tanggal_pelaksanaan.toISOString().split("T")[0],
    created_at: row.created_at.toISOString(),
    updated_at: row.updated_at.toISOString(),
  };
}

export async function getKegiatanByKategori(
  kategori: KategoriKonten,
): Promise<CmsKegiatanDTO[]> {
  const rows = await prisma.cms_kegiatan.findMany({
    where: { kategori },
    orderBy: [{ tanggal_pelaksanaan: "desc" }, { id_kegiatan: "desc" }],
  });
  return rows.map(mapToDTO);
}

export async function getKegiatanById(
  id: number,
): Promise<CmsKegiatanDTO | null> {
  const row = await prisma.cms_kegiatan.findUnique({
    where: { id_kegiatan: id },
  });
  return row ? mapToDTO(row) : null;
}

export async function createKegiatan(
  input: KegiatanFormInput,
  bannerPath?: string,
): Promise<CmsKegiatanDTO> {
  const created = await prisma.cms_kegiatan.create({
    data: {
      kategori: input.kategori,
      judul_kegiatan: input.judul_kegiatan,
      slug: buildUniqueSlug(input.judul_kegiatan),
      isi_berita: input.isi_berita,
      tanggal_pelaksanaan: new Date(
        `${input.tanggal_pelaksanaan}T00:00:00.000Z`,
      ),
      foto_banner: bannerPath ?? null,
    },
  });
  return mapToDTO(created);
}

export async function updateKegiatan(
  id: number,
  input: KegiatanFormInput,
  newBannerPath?: string,
): Promise<CmsKegiatanDTO> {
  const updated = await prisma.cms_kegiatan.update({
    where: { id_kegiatan: id },
    data: {
      judul_kegiatan: input.judul_kegiatan,
      isi_berita: input.isi_berita,
      tanggal_pelaksanaan: new Date(
        `${input.tanggal_pelaksanaan}T00:00:00.000Z`,
      ),
      ...(newBannerPath ? { foto_banner: newBannerPath } : {}),
    },
  });
  return mapToDTO(updated);
}

export async function deleteKegiatan(id: number): Promise<void> {
  await prisma.cms_kegiatan.delete({
    where: { id_kegiatan: id },
  });
}
