import { z } from "zod";
import { KategoriKonten } from "@prisma/client";

export const kegiatanSchema = z.object({
  kategori: z.nativeEnum(KategoriKonten),
  judul_kegiatan: z
    .string()
    .trim()
    .min(5, "Judul minimal 5 karakter.")
    .max(200, "Judul maksimal 200 karakter."),
  isi_berita: z
    .string()
    .trim()
    .min(15, "Isi deskripsi / artikel minimal 15 karakter."),
  tanggal_pelaksanaan: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal pelaksanaan wajib diisi."),
});

export type KegiatanFormInput = z.infer<typeof kegiatanSchema>;
