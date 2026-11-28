"use server";

import { revalidatePath } from "next/cache";
import { KategoriKonten } from "@prisma/client";
import { can } from "@/lib/rbac";
import { deleteUploadedFile, saveUploadedFile } from "@/lib/upload";
import { getCurrentUser } from "@/features/auth/services/auth.service";
import { kegiatanSchema } from "../schemas/kegiatan.schema";
import {
  createKegiatan,
  deleteKegiatan,
  getKegiatanById,
  updateKegiatan,
} from "../services/kegiatan.service";
import { KegiatanActionResponse } from "../types/kegiatan.types";

function getRequiredPermission(kategori: KategoriKonten) {
  return kategori === "berita" ? "berita:manage" : "kegiatan:manage";
}

function revalidateKontenRoutes(kategori: KategoriKonten) {
  revalidatePath(
    kategori === "berita" ? "/dashboard/berita" : "/dashboard/kegiatan",
  );
  revalidatePath("/");
}

export async function createKegiatanAction(
  formData: FormData,
): Promise<KegiatanActionResponse> {
  try {
    const parsed = kegiatanSchema.safeParse({
      kategori: formData.get("kategori"),
      judul_kegiatan: formData.get("judul_kegiatan"),
      isi_berita: formData.get("isi_berita"),
      tanggal_pelaksanaan: formData.get("tanggal_pelaksanaan"),
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Input tidak valid.",
      };
    }

    const user = await getCurrentUser();
    const perm = getRequiredPermission(parsed.data.kategori);
    if (!user || !can(user.role, perm)) {
      return { success: false, message: "Akses ditolak." };
    }

    const bannerFile = formData.get("foto_banner");
    let bannerPath: string | undefined;
    if (bannerFile instanceof File && bannerFile.size > 0) {
      bannerPath = await saveUploadedFile(bannerFile, "kegiatan", {
        allowPdf: false,
        maxSizeMb: 5,
      });
    }

    await createKegiatan(parsed.data, bannerPath);
    revalidateKontenRoutes(parsed.data.kategori);

    return {
      success: true,
      message:
        parsed.data.kategori === "berita"
          ? "Berita & artikel berhasil dipublikasikan."
          : "Jadwal kegiatan berhasil dipublikasikan.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Gagal menyimpan konten.",
    };
  }
}

export async function updateKegiatanAction(
  id: number,
  formData: FormData,
): Promise<KegiatanActionResponse> {
  try {
    const existing = await getKegiatanById(id);
    if (!existing) {
      return { success: false, message: "Data tidak ditemukan." };
    }

    const parsed = kegiatanSchema.safeParse({
      kategori: existing.kategori,
      judul_kegiatan: formData.get("judul_kegiatan"),
      isi_berita: formData.get("isi_berita"),
      tanggal_pelaksanaan: formData.get("tanggal_pelaksanaan"),
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Input tidak valid.",
      };
    }

    const user = await getCurrentUser();
    const perm = getRequiredPermission(existing.kategori);
    if (!user || !can(user.role, perm)) {
      return { success: false, message: "Akses ditolak." };
    }

    const bannerFile = formData.get("foto_banner");
    let newBannerPath: string | undefined;
    if (bannerFile instanceof File && bannerFile.size > 0) {
      newBannerPath = await saveUploadedFile(bannerFile, "kegiatan", {
        allowPdf: false,
        maxSizeMb: 5,
      });
    }

    await updateKegiatan(id, parsed.data, newBannerPath);
    if (newBannerPath && existing.foto_banner) {
      await deleteUploadedFile(existing.foto_banner);
    }

    revalidateKontenRoutes(existing.kategori);

    return {
      success: true,
      message: "Perubahan berhasil disimpan.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Gagal memperbarui konten.",
    };
  }
}

export async function deleteKegiatanAction(
  id: number,
): Promise<KegiatanActionResponse> {
  try {
    const existing = await getKegiatanById(id);
    if (!existing) {
      return { success: false, message: "Data tidak ditemukan." };
    }

    const user = await getCurrentUser();
    const perm = getRequiredPermission(existing.kategori);
    if (!user || !can(user.role, perm)) {
      return { success: false, message: "Akses ditolak." };
    }

    await deleteKegiatan(id);
    if (existing.foto_banner) {
      await deleteUploadedFile(existing.foto_banner);
    }

    revalidateKontenRoutes(existing.kategori);

    return {
      success: true,
      message: "Konten berhasil dihapus.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Gagal menghapus konten.",
    };
  }
}
