"use client";

import { Users, UserCheck, GraduationCap, FileCheck } from "lucide-react";
import type { BerkasFilterType } from "./AnakPantiFilterBar";

export type KepengasuhanFilterType = "semua" | "aktif" | "alumni";

interface AnakPantiStatsCardsProps {
  totalCount: number;
  aktifCount: number;
  alumniCount: number;
  berkasLengkapCount: number;
  kepengasuhanFilter: KepengasuhanFilterType;
  berkasFilter: BerkasFilterType;
  onSelectKepengasuhan: (filter: KepengasuhanFilterType) => void;
  onSelectBerkas: (filter: BerkasFilterType) => void;
  onResetAll: () => void;
}

export function AnakPantiStatsCards({
  totalCount,
  aktifCount,
  alumniCount,
  berkasLengkapCount,
  kepengasuhanFilter,
  berkasFilter,
  onSelectKepengasuhan,
  onSelectBerkas,
  onResetAll,
}: AnakPantiStatsCardsProps) {
  const isAllActive =
    kepengasuhanFilter === "semua" && berkasFilter === "semua";

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <button
        type="button"
        onClick={onResetAll}
        className={`flex cursor-pointer items-center gap-4 rounded-2xl border bg-white p-5 text-left shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4A3D]/10 ${
          isAllActive
            ? "border-[#1F4A3D] ring-2 ring-[#1F4A3D]/10"
            : "border-[#E2E8E5] hover:border-[#1F4A3D]/30"
        }`}
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#1F4A3D]/15 bg-[#EAF1EE] text-[#1F4A3D]">
          <Users className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-[#5A6B65]">
            Total Anak Terdata
          </p>
          <p className="mt-0.5 font-editorial text-2xl font-semibold text-[#13201C]">
            {totalCount} Anak
          </p>
        </div>
      </button>

      <button
        type="button"
        onClick={() =>
          onSelectKepengasuhan(
            kepengasuhanFilter === "aktif" ? "semua" : "aktif",
          )
        }
        className={`flex cursor-pointer items-center gap-4 rounded-2xl border bg-white p-5 text-left shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4A3D]/10 ${
          kepengasuhanFilter === "aktif"
            ? "border-[#1F7A4D] ring-2 ring-[#1F7A4D]/10"
            : "border-[#E2E8E5] hover:border-[#1F7A4D]/30"
        }`}
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#1F7A4D]/20 bg-[#EAF1EE] text-[#1F7A4D]">
          <UserCheck className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-[#5A6B65]">Anak Asuh Aktif</p>
          <p className="mt-0.5 font-editorial text-2xl font-semibold text-[#13201C]">
            {aktifCount} Anak
          </p>
        </div>
      </button>

      <button
        type="button"
        onClick={() =>
          onSelectKepengasuhan(
            kepengasuhanFilter === "alumni" ? "semua" : "alumni",
          )
        }
        className={`flex cursor-pointer items-center gap-4 rounded-2xl border bg-white p-5 text-left shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4A3D]/10 ${
          kepengasuhanFilter === "alumni"
            ? "border-[#C9A24A] ring-2 ring-[#C9A24A]/15"
            : "border-[#E2E8E5] hover:border-[#C9A24A]/60"
        }`}
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#C9A24A]/30 bg-[#FBF6E8] text-[#8A6A1F]">
          <GraduationCap className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-[#5A6B65]">Sudah Alumni</p>
          <p className="mt-0.5 font-editorial text-2xl font-semibold text-[#13201C]">
            {alumniCount} Orang
          </p>
        </div>
      </button>

      <button
        type="button"
        onClick={() =>
          onSelectBerkas(berkasFilter === "lengkap" ? "semua" : "lengkap")
        }
        className={`flex cursor-pointer items-center gap-4 rounded-2xl border bg-white p-5 text-left shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4A3D]/10 ${
          berkasFilter === "lengkap"
            ? "border-[#C9A24A] ring-2 ring-[#C9A24A]/15"
            : "border-[#E2E8E5] hover:border-[#C9A24A]/60"
        }`}
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E2C47A] bg-[#FFF4DE] text-[#8A6A1F]">
          <FileCheck className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-[#5A6B65]">
            Berkas Utama Lengkap
          </p>
          <p className="mt-0.5 font-editorial text-2xl font-semibold text-[#13201C]">
            {berkasLengkapCount} Anak
          </p>
        </div>
      </button>
    </div>
  );
}
