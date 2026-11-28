"use client";

import { Search } from "lucide-react";
import { FormSelect } from "@/components/ui";
import { formatEnumLabel } from "../utils/anak-panti.utils";
import type { KepengasuhanFilterType } from "./AnakPantiStatsCards";

export type BerkasFilterType = "semua" | "lengkap" | "belum_lengkap";

interface AnakPantiFilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  kepengasuhanFilter: KepengasuhanFilterType;
  onKepengasuhanFilterChange: (val: KepengasuhanFilterType) => void;
  kategoriSosialFilter: string;
  onKategoriSosialFilterChange: (val: string) => void;
  berkasFilter: BerkasFilterType;
  onBerkasFilterChange: (val: BerkasFilterType) => void;
  statusAnakOptions: string[];
  totalCount: number;
  aktifCount: number;
  alumniCount: number;
  berkasLengkapCount: number;
}

export function AnakPantiFilterBar({
  search,
  onSearchChange,
  kepengasuhanFilter,
  onKepengasuhanFilterChange,
  kategoriSosialFilter,
  onKategoriSosialFilterChange,
  berkasFilter,
  onBerkasFilterChange,
  statusAnakOptions,
  totalCount,
  aktifCount,
  alumniCount,
  berkasLengkapCount,
}: AnakPantiFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#E2E8E5] bg-white p-4 lg:flex-row">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Cari data anak panti"
          placeholder="Cari nama anak, NIK, tempat lahir, atau username..."
          className="w-full rounded-full border border-[#E2E8E5] bg-[#F5F7F6] py-2.5 pl-9 pr-4 text-sm text-[#13201C] placeholder:text-[#5A6B65] focus:border-[#1F4A3D]/40 focus:outline-none focus:ring-4 focus:ring-[#1F4A3D]/10"
        />
      </div>

      <div className="lg:w-48">
        <FormSelect
          value={kepengasuhanFilter}
          onChange={(e) =>
            onKepengasuhanFilterChange(e.target.value as KepengasuhanFilterType)
          }
          aria-label="Filter Status Kepengasuhan"
        >
          <option value="semua">
            Semua Kepengasuhan
          </option>
          <option value="aktif">
            Anak Asuh Aktif ({aktifCount})
          </option>
          <option value="alumni">
            Alumni ({alumniCount})
          </option>
        </FormSelect>
      </div>

      <div className="lg:w-44">
        <FormSelect
          value={kategoriSosialFilter}
          onChange={(e) => onKategoriSosialFilterChange(e.target.value)}
          aria-label="Filter Kategori Sosial"
        >
          <option value="semua">
            Semua Kategori
          </option>
          {statusAnakOptions.map((opt) => (
            <option key={opt} value={opt}>
              {formatEnumLabel(opt)}
            </option>
          ))}
        </FormSelect>
      </div>

      <div className="lg:w-52">
        <FormSelect
          value={berkasFilter}
          onChange={(e) =>
            onBerkasFilterChange(e.target.value as BerkasFilterType)
          }
          aria-label="Filter Kelengkapan Berkas"
        >
          <option value="semua">
            Semua Status Berkas
          </option>
          <option value="lengkap">
            Berkas Utama Lengkap ({berkasLengkapCount})
          </option>
          <option value="belum_lengkap">
            Berkas Belum Lengkap ({totalCount - berkasLengkapCount})
          </option>
        </FormSelect>
      </div>
    </div>
  );
}
