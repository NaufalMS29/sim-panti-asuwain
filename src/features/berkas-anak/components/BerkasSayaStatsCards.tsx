"use client";

import { FileText, GraduationCap, IdCard } from "lucide-react";

interface BerkasSayaStatsCardsProps {
  totalCount: number;
  identitasCount: number;
  pendidikanCount: number;
}

export function BerkasSayaStatsCards({
  totalCount,
  identitasCount,
  pendidikanCount,
}: BerkasSayaStatsCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="flex items-center gap-4 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#1F4A3D]/15 bg-[#EAF1EE] text-[#1F4A3D]">
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-[#5A6B65]">Total Dokumen</p>
          <p className="mt-0.5 font-editorial text-2xl font-semibold text-[#13201C]">
            {totalCount} Berkas
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#1F7A4D]/20 bg-[#EAF1EE] text-[#1F7A4D]">
          <IdCard className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-[#5A6B65]">
            Dokumen Kependudukan
          </p>
          <p className="mt-0.5 font-editorial text-2xl font-semibold text-[#13201C]">
            {identitasCount} Berkas
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#C9A24A]/30 bg-[#FBF6E8] text-[#8A6A1F]">
          <GraduationCap className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-[#5A6B65]">
            Pendidikan & Sertifikat
          </p>
          <p className="mt-0.5 font-editorial text-2xl font-semibold text-[#13201C]">
            {pendidikanCount} Berkas
          </p>
        </div>
      </div>
    </div>
  );
}
