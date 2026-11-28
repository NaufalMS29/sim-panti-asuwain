import { can } from "@/lib/rbac";
import { getCurrentUser } from "@/features/auth/services/auth.service";
import { getKegiatanByKategori } from "@/features/kegiatan/services/kegiatan.service";
import { KegiatanClientPage } from "@/features/kegiatan/components/KegiatanClientPage";

export const dynamic = "force-dynamic";

export default async function KegiatanDashboardPage() {
  const [user, items] = await Promise.all([
    getCurrentUser(),
    getKegiatanByKategori("kegiatan"),
  ]);

  return (
    <KegiatanClientPage
      kategori="kegiatan"
      initialData={items}
      canManage={can(user?.role, "kegiatan:manage")}
    />
  );
}
