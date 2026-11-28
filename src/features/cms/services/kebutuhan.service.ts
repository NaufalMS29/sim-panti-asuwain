import { prisma } from "@/lib/prisma";
import { CmsKebutuhanDTO } from "../types/cms.types";
import { CmsKebutuhanInput } from "../schemas/kebutuhan.schema";

export async function getAllCmsKebutuhan(): Promise<CmsKebutuhanDTO[]> {
  const rows = await prisma.cms_kebutuhan_panti.findMany({
    orderBy: [{ status: "asc" }, { id_kebutuhan: "desc" }],
  });

  return rows.map((row) => ({
    ...row,
    updated_at: row.updated_at.toISOString(),
  }));
}

export async function createCmsKebutuhan(
  input: CmsKebutuhanInput,
): Promise<CmsKebutuhanDTO> {
  const created = await prisma.cms_kebutuhan_panti.create({
    data: input,
  });
  return {
    ...created,
    updated_at: created.updated_at.toISOString(),
  };
}

export async function updateCmsKebutuhan(
  id: number,
  input: CmsKebutuhanInput,
): Promise<CmsKebutuhanDTO> {
  const updated = await prisma.cms_kebutuhan_panti.update({
    where: { id_kebutuhan: id },
    data: input,
  });
  return {
    ...updated,
    updated_at: updated.updated_at.toISOString(),
  };
}

export async function deleteCmsKebutuhan(id: number): Promise<void> {
  await prisma.cms_kebutuhan_panti.delete({
    where: { id_kebutuhan: id },
  });
}
