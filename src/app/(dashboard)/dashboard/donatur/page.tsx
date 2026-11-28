import { HandCoins, HeartHandshake, CalendarDays } from "lucide-react";
import { auth } from "@/auth";
import type { RoleName } from "@/features/auth/types/auth.types";
import { DashboardSummaryCard } from "@/components/dashboard/DashboardSummaryCard";

export default async function DonaturDashboardPage() {
  const session = await auth();
  const user = session?.user as
    | { name?: string | null; role?: RoleName }
    | undefined;

  return (
    <div className="space-y-7">
      <div>
        <h1 className="font-editorial text-3xl font-semibold text-[#13201C] sm:text-4xl">
          Selamat Datang, {user?.name || "Sahabat Donatur"}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#5A6B65]">
          Peran akun{" "}
          <span className="font-semibold text-[#1F4A3D]">{user?.role}</span>.
          Terima kasih atas dukungan Anda bagi Panti Asuhan Asuwain Timor.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <DashboardSummaryCard
          label="Total Donasi Terverifikasi"
          value="Rp 0"
          icon={HandCoins}
          tone="success"
        />
        <DashboardSummaryCard
          label="Jumlah Transaksi Donasi"
          value="0 Kali"
          icon={HeartHandshake}
          tone="primary"
        />
        <DashboardSummaryCard
          label="Agenda Panti Mendatang"
          value="0 Kegiatan"
          icon={CalendarDays}
          tone="gold"
        />
      </div>

      <section className="rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8">
        <h2 className="font-editorial text-2xl font-semibold text-[#13201C]">
          Transparansi & Riwayat Donasi
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#5A6B65]">
          Melalui menu <strong>Donasi Saya</strong> di sebelah kiri, Anda dapat
          mengirimkan konfirmasi donasi uang maupun barang serta memantau status
          verifikasi dari pengurus panti secara transparan.
        </p>
      </section>
    </div>
  );
}
