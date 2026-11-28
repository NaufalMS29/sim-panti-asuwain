import { getCmsProfilPanti } from "@/features/cms/services/profil.service";
import { getAllCmsStruktur } from "@/features/cms/services/struktur.service";
import { getAllCmsKebutuhan } from "@/features/cms/services/kebutuhan.service";
import { CmsPantiClientPage } from "@/features/cms/components/CmsPantiClientPage";

export const dynamic = "force-dynamic";

export default async function CmsPantiPage() {
  const [profil, struktur, kebutuhan] = await Promise.all([
    getCmsProfilPanti(),
    getAllCmsStruktur(),
    getAllCmsKebutuhan(),
  ]);

  return (
    <CmsPantiClientPage
      profil={profil}
      struktur={struktur}
      kebutuhan={kebutuhan}
    />
  );
}
