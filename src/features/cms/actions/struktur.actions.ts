"use server";

import { revalidatePath } from "next/cache";
import { can } from "@/lib/rbac";
import { deleteUploadedFile, saveUploadedFile } from "@/lib/upload";
import { getCurrentUser } from "@/features/auth/services/auth.service";
import { cmsStrukturSchema } from "../schemas/struktur.schema";
import {
  createCmsStruktur,
  deleteCmsStruktur,
  getCmsStrukturById,
  updateCmsStruktur,
} from "../services/struktur.service";
import { CmsActionResponse } from "../types/cms.types";

function revalidateStruktur() {
  revalidatePath("/dashboard/cms-panti");
  revalidatePath("/");
}

export async function createCmsStrukturAction(
  formData: FormData,
): Promise<CmsActionResponse> {
  try {
    const user = await getCurrentUser();
    if (!user || !can(user.role, "cms:manage")) {
      return { success: false, message: "Akses ditolak." };
    }

    const parsed = cmsStrukturSchema.safeParse({
      nama_pengurus: formData.get("nama_pengurus"),
      jabatan: formData.get("jabatan"),
      urutan: formData.get("urutan"),
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Input tidak valid.",
      };
    }

    const fotoFile = formData.get("foto");
    let fotoPath: string | undefined;
    if (fotoFile instanceof File && fotoFile.size > 0) {
      fotoPath = await saveUploadedFile(fotoFile, "struktur", {
        allowPdf: false,
        maxSizeMb: 4,
      });
    }

    await createCmsStruktur(parsed.data, fotoPath);
    revalidateStruktur();

    return {
      success: true,
      message: "Data struktur organisasi berhasil ditambahkan.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Gagal menambah pengurus.",
    };
  }
}

export async function updateCmsStrukturAction(
  id: number,
  formData: FormData,
): Promise<CmsActionResponse> {
  try {
    const user = await getCurrentUser();
    if (!user || !can(user.role, "cms:manage")) {
      return { success: false, message: "Akses ditolak." };
    }

    const existing = await getCmsStrukturById(id);
    if (!existing) {
      return { success: false, message: "Data pengurus tidak ditemukan." };
    }

    const parsed = cmsStrukturSchema.safeParse({
      nama_pengurus: formData.get("nama_pengurus"),
      jabatan: formData.get("jabatan"),
      urutan: formData.get("urutan"),
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Input tidak valid.",
      };
    }

    const fotoFile = formData.get("foto");
    let newFotoPath: string | undefined;
    if (fotoFile instanceof File && fotoFile.size > 0) {
      newFotoPath = await saveUploadedFile(fotoFile, "struktur", {
        allowPdf: false,
        maxSizeMb: 4,
      });
    }

    await updateCmsStruktur(id, parsed.data, newFotoPath);
    if (newFotoPath && existing.foto) {
      await deleteUploadedFile(existing.foto);
    }

    revalidateStruktur();
    return {
      success: true,
      message: "Data struktur organisasi berhasil diperbarui.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Gagal memperbarui pengurus.",
    };
  }
}

export async function deleteCmsStrukturAction(
  id: number,
): Promise<CmsActionResponse> {
  try {
    const user = await getCurrentUser();
    if (!user || !can(user.role, "cms:manage")) {
      return { success: false, message: "Akses ditolak." };
    }

    const existing = await getCmsStrukturById(id);
    if (!existing) {
      return { success: false, message: "Data tidak ditemukan." };
    }

    await deleteCmsStruktur(id);
    if (existing.foto) {
      await deleteUploadedFile(existing.foto);
    }

    revalidateStruktur();
    return {
      success: true,
      message: "Data pengurus berhasil dihapus dari struktur.",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Gagal menghapus data.",
    };
  }
}
