"use client";

import { useState } from "react";
import { Info, Search, ShieldCheck } from "lucide-react";
import { Badge, FormSelect } from "@/components/ui";
import type {
  BerkasAnakItem,
  OwnBerkasSummary,
} from "../types/berkas-anak.types";
import {
  formatEnumLabel,
  IDENTITAS_CATEGORIES,
  PENDIDIKAN_CATEGORIES,
} from "../utils/berkas-anak.utils";
import { BerkasSayaStatsCards } from "./BerkasSayaStatsCards";
import { BerkasSayaTable } from "./BerkasSayaTable";
import { BerkasPreviewModal } from "./BerkasPreviewModal";

interface BerkasSayaClientPageProps {
  data: OwnBerkasSummary | null;
  jenisBerkasOptions: string[];
}

export function BerkasSayaClientPage({
  data,
  jenisBerkasOptions,
}: BerkasSayaClientPageProps) {
  const [search, setSearch] = useState("");
  const [kategoriFilter, setKategoriFilter] = useState<string>("semua");
  const [previewItem, setPreviewItem] = useState<BerkasAnakItem | null>(null);

  if (!data) {
    return (
      <div className="max-w-3xl space-y-4">
        <h1 className="font-editorial text-3xl font-semibold text-[#13201C] sm:text-4xl">
          Berkas Dokumen Saya
        </h1>
        <div className="flex items-start gap-3 rounded-2xl border border-[#E2C47A] bg-[#FFF4DE] p-5 text-xs leading-relaxed text-[#8A5A00]">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#8A5A00]" />
          <div>
            <p className="text-sm font-bold">
              Akun Belum Terhubung dengan Biodata Anak Panti
            </p>
            <p className="mt-1">
              Akun login Anda belum ditautkan ke data anak asuh oleh pengurus
              panti. Silakan hubungi pengurus atau admin panti untuk penautan
              akun.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const filteredBerkas = data.berkas.filter((item) => {
    const q = search.toLowerCase();
    const matchSearch =
      item.nama_file.toLowerCase().includes(q) ||
      formatEnumLabel(item.jenis_berkas).toLowerCase().includes(q);
    const matchKategori =
      kategoriFilter === "semua" || item.jenis_berkas === kategoriFilter;
    return matchSearch && matchKategori;
  });

  const identitasCount = data.berkas.filter((b) =>
    IDENTITAS_CATEGORIES.has(b.jenis_berkas.toLowerCase()),
  ).length;

  const pendidikanCount = data.berkas.filter((b) =>
    PENDIDIKAN_CATEGORIES.has(b.jenis_berkas.toLowerCase()),
  ).length;

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-editorial text-3xl font-semibold text-[#13201C] sm:text-4xl">
            Berkas Dokumen Saya
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#5A6B65]">
            Arsip dokumen kependudukan, rapor, ijazah, dan sertifikat atas nama{" "}
            <strong className="font-semibold text-[#13201C]">
              {data.nama_anak}
            </strong>
          </p>
        </div>

        <Badge
          variant="emerald"
          icon={<ShieldCheck className="w-4 h-4" />}
          className="w-fit px-3 py-1.5"
        >
          Mode Lihat & Unduh
        </Badge>
      </div>

      <BerkasSayaStatsCards
        totalCount={data.berkas.length}
        identitasCount={identitasCount}
        pendidikanCount={pendidikanCount}
      />

      <div className="flex items-start gap-3 rounded-2xl border border-[#1F4A3D]/15 bg-[#EAF1EE] p-4 text-xs leading-relaxed text-[#1F4A3D]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4A3D]" />
        <p>
          Pengunggahan dan pembaruan berkas digital dikelola oleh{" "}
          <strong>Pengurus Panti</strong>. Apabila terdapat berkas baru (seperti
          rapor semester atau sertifikat lomba) yang belum tercatat, silakan
          serahkan salinannya kepada pengurus panti.
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-[#E2E8E5] bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Cari berkas dokumen"
            placeholder="Cari nama dokumen atau kategori berkas..."
            className="w-full rounded-full border border-[#E2E8E5] bg-[#F5F7F6] py-2.5 pl-9 pr-4 text-sm text-[#13201C] placeholder:text-[#5A6B65] focus:border-[#1F4A3D]/40 focus:outline-none focus:ring-4 focus:ring-[#1F4A3D]/10"
          />
        </div>

        <div className="sm:w-56">
          <FormSelect
            value={kategoriFilter}
            onChange={(e) => setKategoriFilter(e.target.value)}
            aria-label="Filter Kategori Berkas"
          >
            <option value="semua">
              Semua Kategori ({data.berkas.length})
            </option>
            {jenisBerkasOptions.map((opt) => (
              <option key={opt} value={opt}>
                {formatEnumLabel(opt)}
              </option>
            ))}
          </FormSelect>
        </div>
      </div>

      <BerkasSayaTable
        berkasList={filteredBerkas}
        totalUploaded={data.berkas.length}
        onPreview={setPreviewItem}
      />

      <BerkasPreviewModal
        item={previewItem}
        onClose={() => setPreviewItem(null)}
      />
    </div>
  );
}
