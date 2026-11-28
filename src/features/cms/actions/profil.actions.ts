"use server";

import { revalidatePath } from "next/cache";
import { can } from "@/lib/rbac";
import { deleteUploadedFile, saveUploadedFile } from "@/lib/upload";
import { getCurrentUser } from "@/features/auth/services/auth.service";
import { cmsProfilSchema } from "../schemas/profil.schema";
import {
  getCmsProfilPanti,
  upsertCmsProfilPanti,
} from "../services/profil.service";
import { CmsActionResponse } from "../types/cms.types";

export async function saveCmsProfilAction(
  formData: FormData,
): Promise<CmsActionResponse> {
  try {
    const user = await getCurrentUser();
    if (!user || !can(user.role, "cms:manage")) {
      return { success: false, message: "Akses ditolak." };
    }

    const parsed = cmsProfilSchema.safeParse({
      nama_panti: formData.get("nama_panti"),
      sejarah: formData.get("sejarah"),
      visi_misi: formData.get("visi_misi"),
      no_rekening_bank: formData.get("no_rekening_bank"),
      alamat: formData.get("alamat"),
      email_resmi: formData.get("email_resmi"),
      no_wa_resmi: formData.get("no_wa_resmi"),
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Data profil tidak valid.",
      };
    }

    const existing = await getCmsProfilPanti();
    const qrisFile = formData.get("qr_code_qris");
    let newQrPath: string | undefined;

    if (qrisFile instanceof File && qrisFile.size > 0) {
      newQrPath = await saveUploadedFile(qrisFile, "cms", {
        allowPdf: false,
        maxSizeMb: 4,
      });
    }

    await upsertCmsProfilPanti(parsed.data, newQrPath);

    if (newQrPath && existing?.qr_code_qris) {
      await deleteUploadedFile(existing.qr_code_qris);
    }

    revalidatePath("/dashboard/cms-panti");
    revalidatePath("/");

    return {
      success: true,
      message: "Profil dan informasi rekening panti berhasil disimpan.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Gagal menyimpan profil.",
    };
  }
}
