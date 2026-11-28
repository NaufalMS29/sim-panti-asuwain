"use client";

import { CalendarRange, TrendingDown, TrendingUp, Wallet } from "lucide-react";
import type { KeuanganSummary } from "../types/keuangan.types";
import { formatRupiah } from "../utils/keuangan.utils";

interface KeuanganStatsCardsProps {
  summary: KeuanganSummary;
}

export function KeuanganStatsCards({ summary }: KeuanganStatsCardsProps) {
  const arusBulanIni = summary.pemasukanBulanIni - summary.pengeluaranBulanIni;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div className="space-y-2 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-[#5A6B65]">
            Saldo Kas Saat Ini
          </p>
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-[#1F4A3D]/15 bg-[#EAF1EE] text-[#1F4A3D]">
            <Wallet className="w-4 h-4" />
          </div>
        </div>
        <p
          className={`font-editorial text-2xl font-semibold ${
            summary.saldoAkhir < 0 ? "text-[#B42318]" : "text-[#13201C]"
          }`}
        >
          {formatRupiah(summary.saldoAkhir)}
        </p>
        <p className="text-[11px] text-[#5A6B65]">
          Akumulasi seluruh pemasukan dikurangi pengeluaran
        </p>
      </div>

      <div className="space-y-2 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-[#5A6B65]">
            Total Pemasukan Kas
          </p>
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-[#1F7A4D]/20 bg-[#EAF1EE] text-[#1F7A4D]">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
        <p className="font-editorial text-2xl font-semibold text-[#1F7A4D]">
          {formatRupiah(summary.totalPemasukan)}
        </p>
        <p className="text-[11px] text-[#5A6B65]">
          Dari Donasi:{" "}
          <strong>{formatRupiah(summary.pemasukanDariDonasi)}</strong>
        </p>
      </div>

      <div className="space-y-2 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-[#5A6B65]">
            Total Pengeluaran Kas
          </p>
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-[#B42318]/20 bg-[#FEF3F2] text-[#B42318]">
            <TrendingDown className="w-4 h-4" />
          </div>
        </div>
        <p className="font-editorial text-2xl font-semibold text-[#B42318]">
          {formatRupiah(summary.totalPengeluaran)}
        </p>
        <p className="text-[11px] text-[#5A6B65]">
          Operasional, pendidikan, konsumsi & kebutuhan anak
        </p>
      </div>

      <div className="space-y-2 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-[#5A6B65]">
            Surplus / Defisit Bulan Ini
          </p>
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-[#C9A24A]/30 bg-[#FBF6E8] text-[#8A6A1F]">
            <CalendarRange className="w-4 h-4" />
          </div>
        </div>
        <p
          className={`font-editorial text-2xl font-semibold ${
            arusBulanIni >= 0 ? "text-[#1F7A4D]" : "text-[#B42318]"
          }`}
        >
          {arusBulanIni >= 0 ? "+" : ""}
          {formatRupiah(arusBulanIni)}
        </p>
        <p className="text-[11px] text-[#5A6B65]">
          Masuk {formatRupiah(summary.pemasukanBulanIni)} • Keluar{" "}
          {formatRupiah(summary.pengeluaranBulanIni)}
        </p>
      </div>
    </div>
  );
}
