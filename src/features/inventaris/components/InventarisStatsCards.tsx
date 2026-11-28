"use client";

import {
  AlertTriangle,
  Archive,
  CheckCircle2,
  PackageOpen,
} from "lucide-react";
import type { InventarisLogistikSummary } from "../types/inventaris.types";

interface InventarisStatsCardsProps {
  summary: InventarisLogistikSummary;
}

export function InventarisStatsCards({ summary }: InventarisStatsCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div className="space-y-2 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-[#5A6B65]">
            Total Aset Inventaris
          </p>
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-[#1F4A3D]/15 bg-[#EAF1EE] text-[#1F4A3D]">
            <Archive className="w-4 h-4" />
          </div>
        </div>
        <p className="font-editorial text-2xl font-semibold text-[#13201C]">
          {summary.totalUnitAset} Unit
        </p>
        <p className="text-[11px] text-[#5A6B65]">
          Tersebar dalam <strong>{summary.totalJenisAset}</strong> nomor kode
          aset
        </p>
      </div>

      <div className="space-y-2 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-[#5A6B65]">Aset Kondisi Baik</p>
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-[#1F7A4D]/20 bg-[#EAF1EE] text-[#1F7A4D]">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <p className="font-editorial text-2xl font-semibold text-[#1F7A4D]">
          {summary.asetBaikUnit} Unit
        </p>
        <p className="text-[11px] text-[#5A6B65]">
          Perlu Perbaikan / Rusak:{" "}
          <strong className="text-[#8A6A1F]">
            {summary.asetRusakUnit} Unit
          </strong>
        </p>
      </div>

      <div className="space-y-2 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-[#5A6B65]">
            Jenis Logistik Habis Pakai
          </p>
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-[#C9A24A]/30 bg-[#FBF6E8] text-[#8A6A1F]">
            <PackageOpen className="w-4 h-4" />
          </div>
        </div>
        <p className="font-editorial text-2xl font-semibold text-[#13201C]">
          {summary.totalJenisLogistik} Item
        </p>
        <p className="text-[11px] text-[#5A6B65]">
          Sembako, kebersihan, kesehatan & ATK harian
        </p>
      </div>

      <div className="space-y-2 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-[#5A6B65]">
            Peringatan Stok Logistik
          </p>
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-[#E2C47A] bg-[#FFF4DE] text-[#8A6A1F]">
            <AlertTriangle className="w-4 h-4" />
          </div>
        </div>
        <p
          className={`font-editorial text-2xl font-semibold ${
            summary.stokHabisCount + summary.stokMenipisCount > 0
              ? "text-[#8A6A1F]"
              : "text-[#1F7A4D]"
          }`}
        >
          {summary.stokHabisCount + summary.stokMenipisCount} Item
        </p>
        <p className="text-[11px] text-[#5A6B65]">
          Habis: <strong>{summary.stokHabisCount}</strong> • Menipis (&le;5):{" "}
          <strong>{summary.stokMenipisCount}</strong>
        </p>
      </div>
    </div>
  );
}
