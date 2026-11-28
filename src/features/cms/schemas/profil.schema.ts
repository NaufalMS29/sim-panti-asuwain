import { z } from "zod";

export const cmsProfilSchema = z.object({
  nama_panti: z
    .string()
    .trim()
    .min(3, "Nama panti minimal 3 karakter.")
    .max(100, "Nama panti maksimal 100 karakter."),
  sejarah: z.string().trim().min(10, "Sejarah panti minimal 10 karakter."),
  visi_misi: z.string().trim().min(10, "Visi & misi minimal 10 karakter."),
  no_rekening_bank: z
    .string()
    .trim()
    .min(5, "Nomor rekening bank wajib diisi.")
    .max(50, "Nomor rekening maksimal 50 karakter."),
  alamat: z.string().trim().min(5, "Alamat lengkap wajib diisi."),
  email_resmi: z
    .string()
    .trim()
    .email("Format email resmi tidak valid.")
    .max(100),
  no_wa_resmi: z
    .string()
    .trim()
    .min(8, "Nomor WhatsApp minimal 8 digit.")
    .max(20, "Nomor WhatsApp maksimal 20 karakter."),
});

export type CmsProfilInput = z.infer<typeof cmsProfilSchema>;
