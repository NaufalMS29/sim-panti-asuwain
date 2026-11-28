"use client";

import { Search } from "lucide-react";
import type { StatusKunjunganType } from "../../types/kunjungan.types";

export type KunjunganFilterStatus = "all" | StatusKunjunganType;

interface KunjunganFilterBarProps {
  activeStatus: KunjunganFilterStatus;
  onStatusChange: (status: KunjunganFilterStatus) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  counts: {
    all: number;
    pending: number;
    disetujui: number;
    ditolak: number;
  };
}

export function KunjunganFilterBar({
  activeStatus,
  onStatusChange,
  searchQuery,
  onSearchChange,
  counts,
}: KunjunganFilterBarProps) {
  const tabs: { key: KunjunganFilterStatus; label: string; count: number }[] = [
    { key: "pending", label: "Menunggu Verifikasi", count: counts.pending },
    { key: "disetujui", label: "Disetujui", count: counts.disetujui },
    { key: "ditolak", label: "Ditolak", count: counts.ditolak },
    { key: "all", label: "Semua", count: counts.all },
  ];

  return (
    <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E2E8E5] bg-white p-4 shadow-sm lg:flex-row lg:items-center">
      <div className="flex flex-wrap gap-1.5 rounded-full border border-[#E2E8E5] bg-[#F5F7F6] p-1">
        {tabs.map((tab) => {
          const isActive = activeStatus === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onStatusChange(tab.key)}
              className={`cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4A3D]/20 ${
                isActive
                  ? "bg-[#1F4A3D] text-white shadow-sm"
                  : "text-[#5A6B65] hover:bg-white hover:text-[#13201C]"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          );
        })}
      </div>

      <div className="relative w-full lg:w-80">
        <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#5A6B65]" />
        <input
          type="text"
          aria-label="Cari tiket kunjungan"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari kode tiket, nama, atau instansi..."
          className="w-full rounded-xl border border-[#E2E8E5] bg-white py-2 pr-3.5 pl-9 text-sm text-[#13201C] placeholder:text-[#5A6B65]/70 focus:border-[#1F4A3D] focus:outline-none focus:ring-2 focus:ring-[#1F4A3D]/10"
        />
      </div>
    </div>
  );
}
