"use server";

import { revalidatePath } from "next/cache";
import { can } from "@/lib/rbac";
import { getCurrentUser } from "@/features/auth/services/auth.service";
import { cmsKebutuhanSchema } from "../schemas/kebutuhan.schema";
import {
  createCmsKebutuhan,
  deleteCmsKebutuhan,
  updateCmsKebutuhan,
} from "../services/kebutuhan.service";
import { CmsActionResponse } from "../types/cms.types";

function revalidateKebutuhan() {
  revalidatePath("/dashboard/cms-panti");
  revalidatePath("/");
}

export async function saveCmsKebutuhanAction(
  payload: unknown,
  id?: number,
): Promise<CmsActionResponse> {
  try {
    const user = await getCurrentUser();
    if (!user || !can(user.role, "cms:manage")) {
      return { success: false, message: "Akses ditolak." };
    }

    const parsed = cmsKebutuhanSchema.safeParse(payload);
    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Input tidak valid.",
      };
    }

    if (id) {
      await updateCmsKebutuhan(id, parsed.data);
    } else {
      await createCmsKebutuhan(parsed.data);
    }

    revalidateKebutuhan();
    return {
      success: true,
      message: id
        ? "Target kebutuhan panti berhasil diperbarui."
        : "Target kebutuhan panti berhasil ditambahkan.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Gagal menyimpan kebutuhan.",
    };
  }
}

export async function deleteCmsKebutuhanAction(
  id: number,
): Promise<CmsActionResponse> {
  try {
    const user = await getCurrentUser();
    if (!user || !can(user.role, "cms:manage")) {
      return { success: false, message: "Akses ditolak." };
    }

    await deleteCmsKebutuhan(id);
    revalidateKebutuhan();

    return {
      success: true,
      message: "Item kebutuhan panti berhasil dihapus.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Gagal menghapus kebutuhan.",
    };
  }
}
