import { Baby, HeartHandshake, Wallet, Package } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { DashboardSummaryCard } from "@/components/dashboard/DashboardSummaryCard";

export default async function PengurusDashboardPage() {
  const [totalAnak, totalDonatur] = await Promise.all([
    prisma.anak_panti.count(),
    prisma.donatur.count(),
  ]);

  const stats = [
    {
      label: "Total Anak Asuh",
      value: totalAnak,
      icon: Baby,
      tone: "success" as const,
    },
    {
      label: "Donatur Aktif",
      value: totalDonatur,
      icon: HeartHandshake,
      tone: "primary" as const,
    },
    {
      label: "Antrean Verifikasi Donasi",
      value: 0,
      icon: Wallet,
      tone: "gold" as const,
    },
    {
      label: "Item Inventaris Panti",
      value: 0,
      icon: Package,
      tone: "primary" as const,
    },
  ];

  return (
    <div className="space-y-7">
      <div>
        <h1 className="font-editorial text-3xl font-semibold text-[#13201C] sm:text-4xl">
          Dashboard Pengurus Panti
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#5A6B65]">
          Pantau perkembangan anak asuh, verifikasi donasi masuk, pencatatan
          kas, dan jadwal kegiatan panti.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          return (
            <DashboardSummaryCard
              key={item.label}
              label={item.label}
              value={item.value}
              icon={item.icon}
              tone={item.tone}
            />
          );
        })}
      </div>

      <section className="rounded-3xl border border-[#E2E8E5] bg-white p-6 sm:p-8">
        <h2 className="font-editorial text-2xl font-semibold text-[#13201C]">
          Ringkasan Tugas Operasional
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#5A6B65]">
          Gunakan menu navigasi di sebelah kiri untuk memperbarui data
          perkembangan anak panti, memverifikasi bukti transfer donasi, serta
          mencatat arus kas dan stok barang panti.
        </p>
      </section>
    </div>
  );
}
