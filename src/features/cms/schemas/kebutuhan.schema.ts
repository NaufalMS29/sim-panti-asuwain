import { z } from "zod";
import { JenisDonasi, StatusKebutuhan } from "@prisma/client";

export const cmsKebutuhanSchema = z.object({
  nama_kebutuhan: z
    .string()
    .trim()
    .min(3, "Nama kebutuhan minimal 3 karakter.")
    .max(100, "Nama kebutuhan maksimal 100 karakter."),
  jenis_kebutuhan: z.nativeEnum(JenisDonasi, {
    error: "Jenis kebutuhan tidak valid.",
  }),
  target_jumlah: z.coerce
    .number()
    .int("Target jumlah harus bilangan bulat.")
    .min(1, "Target jumlah minimal 1."),
  jumlah_terkumpul: z.coerce
    .number()
    .int("Jumlah terkumpul harus bilangan bulat.")
    .min(0, "Jumlah terkumpul tidak boleh negatif."),
  satuan: z
    .string()
    .trim()
    .min(1, "Satuan wajib diisi.")
    .max(30, "Satuan maksimal 30 karakter."),
  status: z.nativeEnum(StatusKebutuhan, {
    error: "Status kebutuhan tidak valid.",
  }),
});

export type CmsKebutuhanInput = z.infer<typeof cmsKebutuhanSchema>;
