"use client";

import { Search } from "lucide-react";
import { FormSelect } from "@/components/ui";

export type AktivitasFilterType = "semua" | "terdata" | "belum_terdata";

interface AlumniFilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  tahunFilter: string;
  onTahunFilterChange: (val: string) => void;
  aktivitasFilter: AktivitasFilterType;
  onAktivitasFilterChange: (val: AktivitasFilterType) => void;
  tahunLulusList: number[];
  totalCount: number;
  aktivitasTerdataCount: number;
}

export function AlumniFilterBar({
  search,
  onSearchChange,
  tahunFilter,
  onTahunFilterChange,
  aktivitasFilter,
  onAktivitasFilterChange,
  tahunLulusList,
  totalCount,
  aktivitasTerdataCount,
}: AlumniFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#E2E8E5] bg-white p-4 lg:flex-row">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Cari data alumni"
          placeholder="Cari nama alumni, NIK, pekerjaan, kontak, atau alamat domisili..."
          className="w-full rounded-full border border-[#E2E8E5] bg-[#F5F7F6] py-2.5 pl-9 pr-4 text-sm text-[#13201C] placeholder:text-[#5A6B65] focus:border-[#1F4A3D]/40 focus:outline-none focus:ring-4 focus:ring-[#1F4A3D]/10"
        />
      </div>

      <div className="lg:w-48">
        <FormSelect
          value={tahunFilter}
          onChange={(e) => onTahunFilterChange(e.target.value)}
          aria-label="Filter Tahun Lulus"
        >
          <option value="semua">Semua Tahun Lulus</option>
          {tahunLulusList.map((tahun) => (
            <option key={tahun} value={String(tahun)}>
              Lulusan {tahun}
            </option>
          ))}
        </FormSelect>
      </div>

      <div className="lg:w-60">
        <FormSelect
          value={aktivitasFilter}
          onChange={(e) =>
            onAktivitasFilterChange(e.target.value as AktivitasFilterType)
          }
          aria-label="Filter Kelengkapan Jejak Alumni"
        >
          <option value="semua">Semua Status Aktivitas</option>
          <option value="terdata">Pekerjaan/Kuliah Terdata ({aktivitasTerdataCount})</option>
          <option value="belum_terdata">Belum Diperbarui ({totalCount - aktivitasTerdataCount})</option>
        </FormSelect>
      </div>
    </div>
  );
}
