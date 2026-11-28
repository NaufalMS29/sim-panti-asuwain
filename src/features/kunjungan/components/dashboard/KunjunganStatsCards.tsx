"use client";

import { CalendarDays, Clock, CheckCircle2, XCircle } from "lucide-react";

type StatTone = "primary" | "warning" | "success" | "danger";

const TONE_CLASSES: Record<StatTone, string> = {
  primary: "bg-[#EAF1EE] text-[#1F4A3D] border-[#1F4A3D]/15",
  warning: "bg-[#FFF4DE] text-[#8A5A00] border-[#E2C47A]",
  success: "bg-[#EAF1EE] text-[#1F7A4D] border-[#1F7A4D]/20",
  danger: "bg-[#FEF3F2] text-[#B42318] border-[#B42318]/20",
};

interface KunjunganStatsCardsProps {
  counts: {
    all: number;
    pending: number;
    disetujui: number;
    ditolak: number;
  };
}

export function KunjunganStatsCards({ counts }: KunjunganStatsCardsProps) {
  const cards = [
    {
      label: "Total Pengajuan",
      value: counts.all,
      icon: CalendarDays,
      tone: "primary" as const,
    },
    {
      label: "Menunggu Verifikasi",
      value: counts.pending,
      icon: Clock,
      tone: "warning" as const,
    },
    {
      label: "Jadwal Disetujui",
      value: counts.disetujui,
      icon: CheckCircle2,
      tone: "success" as const,
    },
    {
      label: "Ditolak",
      value: counts.ditolak,
      icon: XCircle,
      tone: "danger" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="flex items-center justify-between gap-4 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm"
          >
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#5A6B65]">{card.label}</p>
              <p className="mt-1 font-editorial text-3xl font-semibold text-[#13201C]">
                {card.value}
              </p>
            </div>
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${TONE_CLASSES[card.tone]}`}
              aria-hidden="true"
            >
              <Icon className="h-5 w-5" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
