import { z } from "zod";

const optionalDateSchema = z
  .string()
  .trim()
  .optional()
  .transform((val) => (val && val.length > 0 ? val : null))
  .refine((val) => val === null || /^\d{4}-\d{2}-\d{2}$/.test(val), {
    message: "Format tanggal tidak valid.",
  });

export const legalitasSchema = z.object({
  nama_dokumen: z
    .string()
    .trim()
    .min(3, "Nama dokumen minimal 3 karakter.")
    .max(100, "Nama dokumen maksimal 100 karakter."),
  nomor_dokumen: z
    .string()
    .trim()
    .min(2, "Nomor dokumen wajib diisi.")
    .max(100, "Nomor dokumen maksimal 100 karakter."),
  penerbit: z
    .string()
    .trim()
    .min(2, "Instansi penerbit wajib diisi.")
    .max(100, "Penerbit maksimal 100 karakter."),
  tanggal_terbit: optionalDateSchema,
  tanggal_berlaku: optionalDateSchema,
});

export type LegalitasFormInput = z.infer<typeof legalitasSchema>;
