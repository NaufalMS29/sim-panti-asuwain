"use client";

import { formatRupiah } from "../../utils/donasi.utils";

interface DonasiSayaStatsCardsProps {
  totalDonasiUang: number;
  totalTransaksi: number;
  pendingCount: number;
}

export function DonasiSayaStatsCards({
  totalDonasiUang,
  totalTransaksi,
  pendingCount,
}: DonasiSayaStatsCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <p className="text-xs font-medium text-[#5A6B65]">
          Total Donasi Uang Terverifikasi
        </p>
        <p className="mt-1 font-editorial text-2xl font-semibold text-[#1F4A3D]">
          {formatRupiah(totalDonasiUang)}
        </p>
      </div>

      <div className="rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <p className="text-xs font-medium text-[#5A6B65]">
          Transaksi Terverifikasi
        </p>
        <p className="mt-1 font-editorial text-2xl font-semibold text-[#13201C]">
          {totalTransaksi} Transaksi
        </p>
      </div>

      <div className="rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <p className="text-xs font-medium text-[#5A6B65]">
          Menunggu Verifikasi Pengurus
        </p>
        <p className="mt-1 font-editorial text-2xl font-semibold text-[#8A6A1F]">
          {pendingCount} Transaksi
        </p>
      </div>
    </div>
  );
}
