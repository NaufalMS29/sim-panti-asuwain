import { z } from "zod";

export const cmsStrukturSchema = z.object({
  nama_pengurus: z
    .string()
    .trim()
    .min(2, "Nama pengurus minimal 2 karakter.")
    .max(100, "Nama pengurus maksimal 100 karakter."),
  jabatan: z
    .string()
    .trim()
    .min(2, "Jabatan wajib diisi.")
    .max(50, "Jabatan maksimal 50 karakter."),
  urutan: z.coerce
    .number()
    .int("Urutan harus bilangan bulat.")
    .min(1, "Urutan minimal 1.")
    .max(999, "Urutan maksimal 999."),
});

export type CmsStrukturInput = z.infer<typeof cmsStrukturSchema>;
