import { prisma } from "@/lib/prisma";
import { CmsProfilPantiDTO } from "../types/cms.types";
import { CmsProfilInput } from "../schemas/profil.schema";

export async function getCmsProfilPanti(): Promise<CmsProfilPantiDTO | null> {
  const profil = await prisma.cms_profil_panti.findFirst({
    orderBy: { id_profil: "asc" },
  });
  if (!profil) return null;

  return {
    ...profil,
    updated_at: profil.updated_at.toISOString(),
  };
}

export async function upsertCmsProfilPanti(
  input: CmsProfilInput,
  newQrPath?: string,
): Promise<CmsProfilPantiDTO> {
  const existing = await prisma.cms_profil_panti.findFirst({
    orderBy: { id_profil: "asc" },
  });

  const saved = existing
    ? await prisma.cms_profil_panti.update({
        where: { id_profil: existing.id_profil },
        data: {
          ...input,
          ...(newQrPath ? { qr_code_qris: newQrPath } : {}),
        },
      })
    : await prisma.cms_profil_panti.create({
        data: {
          ...input,
          qr_code_qris: newQrPath ?? null,
        },
      });

  return {
    ...saved,
    updated_at: saved.updated_at.toISOString(),
  };
}
