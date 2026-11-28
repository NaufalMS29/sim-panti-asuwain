import { Users, ShieldCheck, Baby, HeartHandshake } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { DashboardSummaryCard } from "@/components/dashboard/DashboardSummaryCard";

export default async function AdminDashboardPage() {
  const [totalUsers, totalPengurus, totalAnak, totalDonatur] =
    await Promise.all([
      prisma.users.count(),
      prisma.pengurus.count(),
      prisma.anak_panti.count(),
      prisma.donatur.count(),
    ]);

  const stats = [
    {
      label: "Total Akun Pengguna",
      value: totalUsers,
      icon: Users,
      tone: "primary" as const,
    },
    {
      label: "Pengurus Panti",
      value: totalPengurus,
      icon: ShieldCheck,
      tone: "gold" as const,
    },
    {
      label: "Anak Asuh Terdaftar",
      value: totalAnak,
      icon: Baby,
      tone: "success" as const,
    },
    {
      label: "Donatur Terdaftar",
      value: totalDonatur,
      icon: HeartHandshake,
      tone: "gold" as const,
    },
  ];

  return (
    <div className="space-y-7">
      <div>
        <h1 className="font-editorial text-3xl font-semibold text-[#13201C] sm:text-4xl">
          Dashboard Administrator
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#5A6B65]">
          Ringkasan kendali akun pengguna, struktur kepengurusan, dan
          operasional Panti Asuhan Asuwain Timor.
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
          Status Sistem & Hak Akses
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#5A6B65]">
          Anda masuk sebagai <strong>Admin</strong> dengan akses penuh terhadap
          seluruh modul data master, verifikasi donasi, keuangan, inventaris,
          serta manajemen akun pengurus dan anak panti.
        </p>
      </section>
    </div>
  );
}
