"use client";

import Link from "next/link";
import { ArrowLeft, FileText, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui";
import type { AnakBerkasDetail } from "../types/berkas-anak.types";
import { formatEnumLabel } from "../utils/berkas-anak.utils";

interface BerkasAnakProfileHeaderProps {
  detail: AnakBerkasDetail;
}

export function BerkasAnakProfileHeader({
  detail,
}: BerkasAnakProfileHeaderProps) {
  const isAlumni = Boolean(detail.alumni);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/dashboard/data-anak-panti"
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-[#1F4A3D] transition-colors hover:bg-[#EAF1EE]"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Data Anak Panti
        </Link>

        {isAlumni && (
          <Link
            href="/dashboard/data-alumni"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-[#8A6A1F] transition-colors hover:bg-[#FBF6E8]"
          >
            <GraduationCap className="w-4 h-4" />
            Lihat di Direktori Data Alumni
          </Link>
        )}
      </div>

      <div className="flex flex-col gap-4 rounded-2xl border border-[#E2E8E5] bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="font-editorial text-3xl font-semibold text-[#13201C]">
              {detail.nama_anak}
            </h1>
            <Badge variant="slate">{formatEnumLabel(detail.status_anak)}</Badge>
            <Badge variant={isAlumni ? "purple" : "emerald"}>
              {isAlumni
                ? `Alumni (${detail.alumni?.tahun_lulus})`
                : "Anak Asuh Aktif"}
            </Badge>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#5A6B65]">
            NIK: <span className="font-mono">{detail.nik || "-"}</span> •{" "}
            {detail.tempat_lahir}, {detail.tanggal_lahir} • Masuk Panti:{" "}
            {detail.tanggal_masuk}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <Badge
            variant="blue"
            icon={<FileText className="w-3.5 h-3.5" />}
            className="px-3 py-1.5"
          >
            {detail.berkas.length} Berkas Tersimpan
          </Badge>
        </div>
      </div>
    </div>
  );
}
