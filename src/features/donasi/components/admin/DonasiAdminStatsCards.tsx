"use client";

import { Banknote, Clock, Package } from "lucide-react";
import { formatRupiah } from "../../utils/donasi.utils";

interface DonasiAdminStatsCardsProps {
  totalUangTerverifikasi: number;
  pendingCount: number;
  barangTerverifikasiCount: number;
  isPendingFilterActive: boolean;
  onTogglePendingFilter: () => void;
}

export function DonasiAdminStatsCards({
  totalUangTerverifikasi,
  pendingCount,
  barangTerverifikasiCount,
  isPendingFilterActive,
  onTogglePendingFilter,
}: DonasiAdminStatsCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="flex items-center gap-4 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#1F4A3D]/20 bg-[#EAF1EE] text-[#1F4A3D]">
          <Banknote className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-[#5A6B65]">
            Total Donasi Uang Terverifikasi
          </p>
          <p className="mt-0.5 font-editorial text-2xl font-semibold text-[#13201C]">
            {formatRupiah(totalUangTerverifikasi)}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onTogglePendingFilter}
        className={`flex items-center gap-4 rounded-2xl border bg-white p-5 text-left shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4A3D]/15 ${
          isPendingFilterActive
            ? "border-[#C9A24A] ring-2 ring-[#C9A24A]/20"
            : "border-[#E2E8E5] hover:border-[#C9A24A]/60"
        }`}
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E2C47A] bg-[#E2C47A]/20 text-[#8A6A1F]">
          <Clock className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-[#5A6B65]">
            Menunggu Verifikasi
          </p>
          <p className="mt-0.5 font-editorial text-2xl font-semibold text-[#8A6A1F]">
            {pendingCount} Transaksi
          </p>
        </div>
      </button>

      <div className="flex items-center gap-4 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#1F4A3D]/15 bg-[#EAF1EE] text-[#1F4A3D]">
          <Package className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-[#5A6B65]">
            Donasi Barang Terverifikasi
          </p>
          <p className="mt-0.5 font-editorial text-2xl font-semibold text-[#13201C]">
            {barangTerverifikasiCount} Paket
          </p>
        </div>
      </div>
    </div>
  );
}
