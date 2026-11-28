"use client";

import { useState } from "react";
import {
  Download,
  Link2,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { Badge, Button, FormInput, FormSelect } from "@/components/ui";
import type {
  InventarisBarangItem,
  KondisiInventarisType,
} from "../../types/inventaris.types";
import {
  exportInventarisCsv,
  formatKondisiLabel,
} from "../../utils/inventaris.utils";

interface InventarisTabSectionProps {
  items: InventarisBarangItem[];
  canManage: boolean;
  loading: boolean;
  onOpenCreate: () => void;
  onOpenEdit: (item: InventarisBarangItem) => void;
  onRequestDelete: (item: InventarisBarangItem) => void;
}

export function InventarisTabSection({
  items,
  canManage,
  loading,
  onOpenCreate,
  onOpenEdit,
  onRequestDelete,
}: InventarisTabSectionProps) {
  const [search, setSearch] = useState("");
  const [kondisiFilter, setKondisiFilter] = useState<
    "semua" | KondisiInventarisType
  >("semua");
  const [sumberFilter, setSumberFilter] = useState<
    "semua" | "donasi" | "manual"
  >("semua");

  const filteredItems = items.filter((item) => {
    const q = search.toLowerCase();
    const matchSearch =
      item.kode_inventaris.toLowerCase().includes(q) ||
      item.nama_barang.toLowerCase().includes(q) ||
      item.lokasi_penyimpanan.toLowerCase().includes(q) ||
      (item.kode_donasi || "").toLowerCase().includes(q) ||
      (item.keterangan || "").toLowerCase().includes(q);

    const matchKondisi =
      kondisiFilter === "semua" || item.kondisi === kondisiFilter;

    const matchSumber =
      sumberFilter === "semua" ||
      (sumberFilter === "donasi" && item.is_auto_donasi) ||
      (sumberFilter === "manual" && !item.is_auto_donasi);

    return matchSearch && matchKondisi && matchSumber;
  });

  const renderKondisiBadge = (kondisi: KondisiInventarisType) => {
    switch (kondisi) {
      case "baik":
        return <Badge variant="emerald">{formatKondisiLabel(kondisi)}</Badge>;
      case "rusak_ringan":
        return <Badge variant="amber">{formatKondisiLabel(kondisi)}</Badge>;
      case "rusak_berat":
        return <Badge variant="red">{formatKondisiLabel(kondisi)}</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      {/* Filter & Action Toolbar */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E2E8E5] bg-white p-4 shadow-sm lg:flex-row lg:items-center">
        <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="relative sm:col-span-6">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
            <FormInput
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kode aset, nama barang, lokasi, atau kode donasi..."
              aria-label="Cari aset inventaris"
              className="pl-9"
            />
          </div>

          <div className="sm:col-span-3">
            <FormSelect
              value={kondisiFilter}
              onChange={(e) =>
                setKondisiFilter(
                  e.target.value as "semua" | KondisiInventarisType,
                )
              }
              aria-label="Filter kondisi inventaris"
            >
              <option value="semua">Semua Kondisi</option>
              <option value="baik">Baik</option>
              <option value="rusak_ringan">Rusak Ringan</option>
              <option value="rusak_berat">Rusak Berat</option>
            </FormSelect>
          </div>

          <div className="sm:col-span-3">
            <FormSelect
              value={sumberFilter}
              onChange={(e) =>
                setSumberFilter(
                  e.target.value as "semua" | "donasi" | "manual",
                )
              }
              aria-label="Filter sumber aset"
            >
              <option value="semua">Semua Sumber</option>
              <option value="donasi">Otomatis dari Donasi</option>
              <option value="manual">Pengadaan Mandiri</option>
            </FormSelect>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            icon={<Download className="w-4 h-4 text-[#1F4A3D]" />}
            onClick={() => exportInventarisCsv(filteredItems)}
            disabled={filteredItems.length === 0}
          >
            Ekspor CSV ({filteredItems.length})
          </Button>

          {canManage && (
            <Button
              type="button"
              variant="primary"
              size="sm"
              icon={<Plus className="w-4 h-4" />}
              onClick={onOpenCreate}
            >
              Tambah Aset
            </Button>
          )}
        </div>
      </div>

      {/* Tabel Inventaris Barang */}
      <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8E5] bg-[#F5F7F6] text-xs font-semibold text-[#5A6B65] uppercase">
                <th className="py-3.5 px-4">Kode & Sumber</th>
                <th className="py-3.5 px-4">Nama Barang & Keterangan</th>
                <th className="py-3.5 px-4">Lokasi & Tgl Perolehan</th>
                <th className="py-3.5 px-4 text-center">Jumlah</th>
                <th className="py-3.5 px-4 text-center">Kondisi</th>
                {canManage && <th className="py-3.5 px-4 text-right">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8E5] text-sm">
              {filteredItems.length === 0 ? (
                <tr>
                  <td
                    colSpan={canManage ? 6 : 5}
                    className="py-10 text-center text-sm text-[#5A6B65]"
                  >
                    Belum ada data aset inventaris yang sesuai dengan filter.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr
                    key={item.id_inventaris}
                    className="transition-colors duration-200 hover:bg-[#F5F7F6]"
                  >
                    <td className="py-3.5 px-4 text-xs">
                      <p className="font-mono font-bold text-[#13201C]">
                        {item.kode_inventaris}
                      </p>
                      <div className="mt-1">
                        {item.is_auto_donasi ? (
                          <Badge
                            variant="blue"
                            icon={<Link2 className="w-3 h-3" />}
                            className="text-[10px] font-mono"
                          >
                            {item.kode_donasi}
                          </Badge>
                        ) : (
                          <Badge variant="slate" className="text-[10px]">
                            Pengadaan Mandiri
                          </Badge>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-xs max-w-sm">
                      <p className="text-sm font-semibold text-[#13201C]">
                        {item.nama_barang}
                      </p>
                      {item.keterangan && (
                        <p className="mt-0.5 leading-relaxed text-[#5A6B65]">
                          {item.keterangan}
                        </p>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-xs">
                      <p className="inline-flex items-center gap-1 font-medium text-[#13201C]">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1F4A3D]" />
                        {item.lokasi_penyimpanan}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#5A6B65]">
                        Perolehan: {item.tgl_perolehan_display}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 text-center font-bold text-[#13201C] whitespace-nowrap">
                      {item.jumlah} Unit
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      {renderKondisiBadge(item.kondisi)}
                    </td>

                    {canManage && (
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <Button
                            type="button"
                            variant="outline-amber"
                            size="xs"
                            disabled={loading}
                            onClick={() => onOpenEdit(item)}
                            title={
                              item.is_auto_donasi
                                ? "Perbarui Lokasi / Kondisi Aset Donasi"
                                : "Ubah Data Inventaris"
                            }
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>

                          {!item.is_auto_donasi && (
                            <Button
                              type="button"
                              variant="outline-red"
                              size="xs"
                              disabled={loading}
                              onClick={() => onRequestDelete(item)}
                              title="Hapus Aset Inventaris"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
