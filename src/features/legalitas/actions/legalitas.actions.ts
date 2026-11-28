"use server";

import { revalidatePath } from "next/cache";
import { can } from "@/lib/rbac";
import { deleteUploadedFile, saveUploadedFile } from "@/lib/upload";
// Sesuaikan path getCurrentUser dengan yang dipakai di kunjungan.actions.ts Anda
import { getCurrentUser } from "@/features/auth/services/auth.service";
import { legalitasSchema } from "../schemas/legalitas.schema";
import {
  createDokumenLegalitas,
  deleteDokumenLegalitas,
  getDokumenLegalitasById,
  updateDokumenLegalitas,
} from "../services/legalitas.service";
import { LegalitasActionResponse } from "../types/legalitas.types";

export async function createLegalitasAction(
  formData: FormData,
): Promise<LegalitasActionResponse> {
  try {
    const user = await getCurrentUser();
    if (!user || !can(user.role, "legalitas:manage")) {
      return { success: false, message: "Akses ditolak." };
    }

    const parsed = legalitasSchema.safeParse({
      nama_dokumen: formData.get("nama_dokumen"),
      nomor_dokumen: formData.get("nomor_dokumen"),
      penerbit: formData.get("penerbit"),
      tanggal_terbit: formData.get("tanggal_terbit") || undefined,
      tanggal_berlaku: formData.get("tanggal_berlaku") || undefined,
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Input tidak valid.",
      };
    }

    const file = formData.get("file_dokumen");
    if (!(file instanceof File) || file.size === 0) {
      return {
        success: false,
        message: "File dokumen legalitas (PDF/Gambar) wajib diunggah.",
      };
    }

    const savedPath = await saveUploadedFile(file, "legalitas", {
      allowPdf: true,
      maxSizeMb: 8,
    });

    await createDokumenLegalitas(parsed.data, savedPath);
    revalidatePath("/dashboard/legalitas");

    return {
      success: true,
      message: "Dokumen legalitas berhasil diarsipkan.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Gagal menyimpan dokumen legalitas.",
    };
  }
}

export async function updateLegalitasAction(
  id: number,
  formData: FormData,
): Promise<LegalitasActionResponse> {
  try {
    const user = await getCurrentUser();
    if (!user || !can(user.role, "legalitas:manage")) {
      return { success: false, message: "Akses ditolak." };
    }

    const existing = await getDokumenLegalitasById(id);
    if (!existing) {
      return { success: false, message: "Dokumen tidak ditemukan." };
    }

    const parsed = legalitasSchema.safeParse({
      nama_dokumen: formData.get("nama_dokumen"),
      nomor_dokumen: formData.get("nomor_dokumen"),
      penerbit: formData.get("penerbit"),
      tanggal_terbit: formData.get("tanggal_terbit") || undefined,
      tanggal_berlaku: formData.get("tanggal_berlaku") || undefined,
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Input tidak valid.",
      };
    }

    const file = formData.get("file_dokumen");
    let newFilePath: string | undefined;

    if (file instanceof File && file.size > 0) {
      newFilePath = await saveUploadedFile(file, "legalitas", {
        allowPdf: true,
        maxSizeMb: 8,
      });
    }

    await updateDokumenLegalitas(id, parsed.data, newFilePath);

    if (newFilePath && existing.file_path) {
      await deleteUploadedFile(existing.file_path);
    }

    revalidatePath("/dashboard/legalitas");

    return {
      success: true,
      message: "Dokumen legalitas berhasil diperbarui.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Gagal memperbarui dokumen legalitas.",
    };
  }
}

export async function deleteLegalitasAction(
  id: number,
): Promise<LegalitasActionResponse> {
  try {
    const user = await getCurrentUser();
    if (!user || !can(user.role, "legalitas:manage")) {
      return { success: false, message: "Akses ditolak." };
    }

    const existing = await getDokumenLegalitasById(id);
    if (!existing) {
      return { success: false, message: "Dokumen tidak ditemukan." };
    }

    await deleteDokumenLegalitas(id);
    await deleteUploadedFile(existing.file_path);

    revalidatePath("/dashboard/legalitas");

    return {
      success: true,
      message: "Dokumen legalitas berhasil dihapus.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Gagal menghapus dokumen legalitas.",
    };
  }
}
