import { getAllDokumenLegalitas } from "@/features/legalitas/services/legalitas.service";
import { LegalitasClientPage } from "@/features/legalitas/components/LegalitasClientPage";

export const dynamic = "force-dynamic";

export default async function LegalitasPage() {
  const data = await getAllDokumenLegalitas();
  return <LegalitasClientPage initialData={data} />;
}
