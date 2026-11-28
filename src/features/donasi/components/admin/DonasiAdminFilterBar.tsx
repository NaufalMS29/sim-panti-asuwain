"use client";

import { Search } from "lucide-react";
import { FormInput, FormSelect } from "@/components/ui";

export type DonasiJenisFilter = "semua" | "uang" | "barang";
export type DonasiStatusFilter =
  | "semua"
  | "pending"
  | "terverifikasi"
  | "ditolak";

interface DonasiAdminFilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  jenisFilter: DonasiJenisFilter;
  onJenisFilterChange: (val: DonasiJenisFilter) => void;
  statusFilter: DonasiStatusFilter;
  onStatusFilterChange: (val: DonasiStatusFilter) => void;
  pendingCount: number;
}

export function DonasiAdminFilterBar({
  search,
  onSearchChange,
  jenisFilter,
  onJenisFilterChange,
  statusFilter,
  onStatusFilterChange,
  pendingCount,
}: DonasiAdminFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#E2E8E5] bg-white p-4 shadow-sm lg:flex-row">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute top-1/2 left-3 z-10 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
        <FormInput
          type="text"
          aria-label="Cari transaksi donasi"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari kode donasi, nama pengirim, donatur, nama barang, atau catatan..."
          className="pl-9"
        />
      </div>

      <div className="lg:w-44">
        <FormSelect
          value={jenisFilter}
          onChange={(e) =>
            onJenisFilterChange(e.target.value as DonasiJenisFilter)
          }
        >
          <option value="semua">Semua Jenis</option>
          <option value="uang">Donasi Uang</option>
          <option value="barang">Donasi Barang</option>
        </FormSelect>
      </div>

      <div className="lg:w-52">
        <FormSelect
          value={statusFilter}
          onChange={(e) =>
            onStatusFilterChange(e.target.value as DonasiStatusFilter)
          }
        >
          <option value="semua">Semua Status</option>
          <option value="pending">Menunggu Verifikasi ({pendingCount})</option>
          <option value="terverifikasi">Terverifikasi</option>
          <option value="ditolak">Ditolak</option>
        </FormSelect>
      </div>
    </div>
  );
}
