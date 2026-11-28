"use client";

import { Briefcase, Calendar, GraduationCap } from "lucide-react";
import type { AktivitasFilterType } from "./AlumniFilterBar";

interface AlumniStatsCardsProps {
  totalCount: number;
  aktivitasTerdataCount: number;
  latestCohortYear: number | null;
  latestCohortCount: number;
  tahunFilter: string;
  aktivitasFilter: AktivitasFilterType;
  onSelectAktivitas: (filter: AktivitasFilterType) => void;
  onSelectTahun: (tahun: string) => void;
  onResetAll: () => void;
}

export function AlumniStatsCards({
  totalCount,
  aktivitasTerdataCount,
  latestCohortYear,
  latestCohortCount,
  tahunFilter,
  aktivitasFilter,
  onSelectAktivitas,
  onSelectTahun,
  onResetAll,
}: AlumniStatsCardsProps) {
  const isAllActive = tahunFilter === "semua" && aktivitasFilter === "semua";
  const isLatestCohortActive =
    latestCohortYear !== null && tahunFilter === String(latestCohortYear);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <button
        type="button"
        onClick={onResetAll}
        className={`flex cursor-pointer items-center gap-4 rounded-2xl border bg-white p-5 text-left shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4A3D]/10 ${
          isAllActive
            ? "border-[#C9A24A] ring-2 ring-[#C9A24A]/15"
            : "border-[#E2E8E5] hover:border-[#C9A24A]/60"
        }`}
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#C9A24A]/30 bg-[#FBF6E8] text-[#8A6A1F]">
          <GraduationCap className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-[#5A6B65]">Total Alumni</p>
          <p className="mt-0.5 font-editorial text-2xl font-semibold text-[#13201C]">
            {totalCount} Lulusan
          </p>
        </div>
      </button>

      <button
        type="button"
        onClick={() =>
          onSelectAktivitas(aktivitasFilter === "terdata" ? "semua" : "terdata")
        }
        className={`flex cursor-pointer items-center gap-4 rounded-2xl border bg-white p-5 text-left shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4A3D]/10 ${
          aktivitasFilter === "terdata"
            ? "border-[#1F7A4D] ring-2 ring-[#1F7A4D]/10"
            : "border-[#E2E8E5] hover:border-[#1F7A4D]/30"
        }`}
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#1F7A4D]/20 bg-[#EAF1EE] text-[#1F7A4D]">
          <Briefcase className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-[#5A6B65]">
            Pekerjaan / Kuliah Terdata
          </p>
          <p className="mt-0.5 font-editorial text-2xl font-semibold text-[#13201C]">
            {aktivitasTerdataCount} Orang
          </p>
        </div>
      </button>

      <button
        type="button"
        disabled={latestCohortYear === null}
        onClick={() => {
          if (latestCohortYear === null) return;
          onSelectTahun(
            isLatestCohortActive ? "semua" : String(latestCohortYear),
          );
        }}
        className={`flex items-center gap-4 rounded-2xl border bg-white p-5 text-left shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4A3D]/10 disabled:cursor-default disabled:hover:shadow-sm disabled:active:scale-100 ${
          isLatestCohortActive
            ? "border-[#1F4A3D] ring-2 ring-[#1F4A3D]/10"
            : "border-[#E2E8E5] hover:border-[#1F4A3D]/30"
        }`}
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#1F4A3D]/15 bg-[#EAF1EE] text-[#1F4A3D]">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-[#5A6B65]">
            {latestCohortYear
              ? `Angkatan Terbaru (${latestCohortYear})`
              : "Angkatan Terbaru"}
          </p>
          <p className="mt-0.5 font-editorial text-2xl font-semibold text-[#13201C]">
            {latestCohortCount} Orang
          </p>
        </div>
      </button>
    </div>
  );
}
