"use client";

import { RotateCcw, Search } from "lucide-react";
import { Button, FormInput, FormSelect } from "@/components/ui";

export type KeuanganJenisFilter = "semua" | "pemasukan" | "pengeluaran";
export type KeuanganSumberFilter = "semua" | "otomatis" | "manual";

interface KeuanganFilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  jenisFilter: KeuanganJenisFilter;
  onJenisFilterChange: (val: KeuanganJenisFilter) => void;
  sumberFilter: KeuanganSumberFilter;
  onSumberFilterChange: (val: KeuanganSumberFilter) => void;
  monthFilter: string;
  onMonthFilterChange: (val: string) => void;
  onResetFilters: () => void;
}

export function KeuanganFilterBar({
  search,
  onSearchChange,
  jenisFilter,
  onJenisFilterChange,
  sumberFilter,
  onSumberFilterChange,
  monthFilter,
  onMonthFilterChange,
  onResetFilters,
}: KeuanganFilterBarProps) {
  const hasActiveFilter =
    search.trim() !== "" ||
    jenisFilter !== "semua" ||
    sumberFilter !== "semua" ||
    monthFilter !== "";

  return (
    <div className="space-y-3 rounded-2xl border border-[#E2E8E5] bg-white p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="relative md:col-span-5">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
          <FormInput
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari kategori, keterangan, kode donasi, atau pengurus..."
            aria-label="Cari transaksi kas"
            className="pl-9"
          />
        </div>

        <div className="md:col-span-2">
          <FormSelect
            value={jenisFilter}
            onChange={(e) =>
              onJenisFilterChange(e.target.value as KeuanganJenisFilter)
            }
            aria-label="Filter jenis kas"
          >
            <option value="semua">Semua Jenis</option>
            <option value="pemasukan">Pemasukan</option>
            <option value="pengeluaran">Pengeluaran</option>
          </FormSelect>
        </div>

        <div className="md:col-span-3">
          <FormSelect
            value={sumberFilter}
            onChange={(e) =>
              onSumberFilterChange(e.target.value as KeuanganSumberFilter)
            }
            aria-label="Filter sumber kas"
          >
            <option value="semua">Semua Sumber Kas</option>
            <option value="otomatis">Otomatis dari Donasi</option>
            <option value="manual">Input Manual Pengurus</option>
          </FormSelect>
        </div>

        <div className="md:col-span-2">
          <FormInput
            type="month"
            value={monthFilter}
            onChange={(e) => onMonthFilterChange(e.target.value)}
            aria-label="Filter bulan"
          />
        </div>
      </div>

      {hasActiveFilter && (
        <div className="flex justify-end">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            icon={<RotateCcw className="w-3.5 h-3.5" />}
            onClick={onResetFilters}
          >
            Reset Filter
          </Button>
        </div>
      )}
    </div>
  );
}
