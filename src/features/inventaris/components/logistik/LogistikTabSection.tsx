"use client";

import { useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Download,
  Link2,
  PackageMinus,
  PackagePlus,
  Search,
  Trash2,
} from "lucide-react";
import { Badge, Button, FormInput, FormSelect } from "@/components/ui";
import type {
  LogistikHabisPakaiItem,
  LogistikKeluarItem,
  LogistikMasukItem,
} from "../../types/inventaris.types";
import {
  exportLogistikCsv,
  LOW_STOCK_THRESHOLD,
} from "../../utils/inventaris.utils";

export type LogistikStatusStokFilter = "semua" | "menipis" | "habis";

interface LogistikTabSectionProps {
  logistikList: LogistikHabisPakaiItem[];
  logistikMasukList: LogistikMasukItem[];
  logistikKeluarList: LogistikKeluarItem[];
  statusStokFilter: LogistikStatusStokFilter;
  onStatusStokFilterChange: (filter: LogistikStatusStokFilter) => void;
  canManage: boolean;
  loading: boolean;
  onOpenMasuk: (preselectedId?: number) => void;
  onOpenKeluar: (preselectedId?: number) => void;
  onRequestDeleteMasuk: (item: LogistikMasukItem) => void;
  onRequestDeleteKeluar: (item: LogistikKeluarItem) => void;
}

export function LogistikTabSection({
  logistikList,
  logistikMasukList,
  logistikKeluarList,
  statusStokFilter,
  onStatusStokFilterChange,
  canManage,
  loading,
  onOpenMasuk,
  onOpenKeluar,
  onRequestDeleteMasuk,
  onRequestDeleteKeluar,
}: LogistikTabSectionProps) {
  const [subTab, setSubTab] = useState<"stok" | "masuk" | "keluar">("stok");
  const [search, setSearch] = useState("");

  const filteredStok = logistikList.filter((item) => {
    const q = search.toLowerCase();
    const matchSearch =
      item.nama_barang.toLowerCase().includes(q) ||
      item.kategori.toLowerCase().includes(q);

    const matchStatus =
      statusStokFilter === "semua" ||
      (statusStokFilter === "habis" && item.stok_jumlah === 0) ||
      (statusStokFilter === "menipis" &&
        item.stok_jumlah > 0 &&
        item.stok_jumlah <= LOW_STOCK_THRESHOLD);

    return matchSearch && matchStatus;
  });

  const filteredMasuk = logistikMasukList.filter((item) => {
    const q = search.toLowerCase();
    return (
      item.nama_barang.toLowerCase().includes(q) ||
      item.keterangan.toLowerCase().includes(q) ||
      (item.kode_donasi || "").toLowerCase().includes(q)
    );
  });

  const filteredKeluar = logistikKeluarList.filter((item) => {
    const q = search.toLowerCase();
    return (
      item.nama_barang.toLowerCase().includes(q) ||
      item.peruntukan.toLowerCase().includes(q) ||
      (item.pencatat_nama || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-4">
      {/* Sub-navigation Kartu Stok & Toolbar */}
      <div className="space-y-3 rounded-2xl border border-[#E2E8E5] bg-white p-4 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSubTab("stok")}
              className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4A3D]/10 ${
                subTab === "stok"
                  ? "border-[#1F4A3D] bg-[#1F4A3D] text-white"
                  : "border-[#E2E8E5] bg-[#F5F7F6] text-[#5A6B65] hover:bg-[#EAF1EE]"
              }`}
            >
              Saldo Stok Gudang ({logistikList.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab("masuk")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4A3D]/10 ${
                subTab === "masuk"
                  ? "border-[#1F4A3D] bg-[#1F4A3D] text-white"
                  : "border-[#E2E8E5] bg-[#F5F7F6] text-[#5A6B65] hover:bg-[#EAF1EE]"
              }`}
            >
              <ArrowDownLeft className="w-3.5 h-3.5" />
              Riwayat Masuk ({logistikMasukList.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab("keluar")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4A3D]/10 ${
                subTab === "keluar"
                  ? "border-[#1F4A3D] bg-[#1F4A3D] text-white"
                  : "border-[#E2E8E5] bg-[#F5F7F6] text-[#5A6B65] hover:bg-[#EAF1EE]"
              }`}
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
              Riwayat Keluar ({logistikKeluarList.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              icon={<Download className="w-4 h-4 text-[#1F4A3D]" />}
              onClick={() => exportLogistikCsv(filteredStok)}
              disabled={filteredStok.length === 0}
            >
              Ekspor Stok CSV
            </Button>

            {canManage && (
              <>
                <Button
                  type="button"
                  variant="success"
                  size="sm"
                  icon={<PackagePlus className="w-4 h-4" />}
                  onClick={() => onOpenMasuk()}
                >
                  Barang Masuk
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  icon={<PackageMinus className="w-4 h-4" />}
                  onClick={() => onOpenKeluar()}
                  disabled={
                    logistikList.filter((i) => i.stok_jumlah > 0).length === 0
                  }
                >
                  Barang Keluar
                </Button>
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 border-t border-[#E2E8E5] pt-3 sm:grid-cols-12">
          <div
            className={`relative ${subTab === "stok" ? "sm:col-span-9" : "sm:col-span-12"}`}
          >
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
            <FormInput
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Cari data logistik"
              placeholder={
                subTab === "stok"
                  ? "Cari nama barang atau kategori logistik..."
                  : subTab === "masuk"
                    ? "Cari nama barang, keterangan, atau kode donasi..."
                    : "Cari nama barang, peruntukan, atau pengurus..."
              }
              className="pl-9"
            />
          </div>

          {subTab === "stok" && (
            <div className="sm:col-span-3">
              <FormSelect
                value={statusStokFilter}
                onChange={(e) =>
                  onStatusStokFilterChange(
                    e.target.value as LogistikStatusStokFilter,
                  )
                }
                aria-label="Filter status stok"
              >
                <option value="semua">Semua Status Stok</option>
                <option value="menipis">
                  Stok Menipis (&le;{LOW_STOCK_THRESHOLD})
                </option>
                <option value="habis">Stok Habis (0)</option>
              </FormSelect>
            </div>
          )}
        </div>
      </div>

      {/* Konten Sub-Tab 1: Saldo Stok Gudang */}
      {subTab === "stok" && (
        <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8E5] bg-[#F5F7F6] text-xs font-semibold text-[#5A6B65] uppercase">
                  <th className="py-3.5 px-4">Nama Barang</th>
                  <th className="py-3.5 px-4">Kategori</th>
                  <th className="py-3.5 px-4 text-right">Sisa Stok</th>
                  <th className="py-3.5 px-4 text-center">Status</th>
                  <th className="py-3.5 px-4">Update Terakhir</th>
                  {canManage && (
                    <th className="py-3.5 px-4 text-right">Aksi Cepat</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8E5] text-sm">
                {filteredStok.length === 0 ? (
                  <tr>
                    <td
                      colSpan={canManage ? 6 : 5}
                      className="py-10 text-center text-sm text-[#5A6B65]"
                    >
                      Belum ada data barang logistik habis pakai yang sesuai
                      dengan filter.
                    </td>
                  </tr>
                ) : (
                  filteredStok.map((item) => {
                    const isHabis = item.stok_jumlah === 0;
                    const isMenipis =
                      item.stok_jumlah > 0 &&
                      item.stok_jumlah <= LOW_STOCK_THRESHOLD;

                    return (
                      <tr
                        key={item.id_logistik}
                        className={
                          isHabis
                            ? "bg-[#FEF3F2]/50 hover:bg-[#FEF3F2]"
                            : isMenipis
                              ? "bg-[#FFF4DE]/50 hover:bg-[#FFF4DE]"
                              : "hover:bg-[#F5F7F6]"
                        }
                      >
                        <td className="py-3.5 px-4 font-semibold text-[#13201C]">
                          {item.nama_barang}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[#5A6B65]">
                          {item.kategori}
                        </td>
                        <td
                          className={`py-3.5 px-4 text-right font-bold whitespace-nowrap ${
                            isHabis
                              ? "text-[#B42318]"
                              : isMenipis
                                ? "text-[#8A6A1F]"
                                : "text-[#13201C]"
                          }`}
                        >
                          {item.stok_jumlah} {item.satuan}
                        </td>
                        <td className="py-3.5 px-4 text-center whitespace-nowrap">
                          {isHabis ? (
                            <Badge variant="red">Habis</Badge>
                          ) : isMenipis ? (
                            <Badge variant="amber">Menipis</Badge>
                          ) : (
                            <Badge variant="emerald">Tersedia</Badge>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[#5A6B65]">
                          {item.updated_at_display}
                        </td>
                        {canManage && (
                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <Button
                                type="button"
                                variant="outline-blue"
                                size="xs"
                                onClick={() => onOpenMasuk(item.id_logistik)}
                                title="Tambah Stok Masuk"
                              >
                                + Masuk
                              </Button>
                              <Button
                                type="button"
                                variant="outline-amber"
                                size="xs"
                                disabled={isHabis}
                                onClick={() => onOpenKeluar(item.id_logistik)}
                                title="Catat Pemakaian Keluar"
                              >
                                - Pakai
                              </Button>
                            </div>
                          </td>
                        )}
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Konten Sub-Tab 2: Riwayat Barang Masuk */}
      {subTab === "masuk" && (
        <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8E5] bg-[#F5F7F6] text-xs font-semibold text-[#5A6B65] uppercase">
                  <th className="py-3.5 px-4">Tanggal & Sumber</th>
                  <th className="py-3.5 px-4">Nama Barang</th>
                  <th className="py-3.5 px-4">Keterangan</th>
                  <th className="py-3.5 px-4 text-right">Jumlah Masuk</th>
                  {canManage && (
                    <th className="py-3.5 px-4 text-right">Aksi</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8E5] text-sm">
                {filteredMasuk.length === 0 ? (
                  <tr>
                    <td
                      colSpan={canManage ? 5 : 4}
                      className="py-10 text-center text-sm text-[#5A6B65]"
                    >
                      Belum ada riwayat penerimaan logistik.
                    </td>
                  </tr>
                ) : (
                  filteredMasuk.map((m) => (
                    <tr
                      key={m.id_logistik_masuk}
                      className="transition-colors duration-200 hover:bg-[#F5F7F6]"
                    >
                      <td className="py-3.5 px-4 text-xs">
                        <p className="font-semibold text-[#13201C]">
                          {m.tanggal_masuk_display}
                        </p>
                        <div className="mt-1">
                          {m.is_auto_donasi ? (
                            <Badge
                              variant="blue"
                              icon={<Link2 className="w-3 h-3" />}
                              className="text-[10px] font-mono"
                            >
                              {m.kode_donasi}
                            </Badge>
                          ) : (
                            <Badge variant="slate" className="text-[10px]">
                              Input Manual
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs">
                        <p className="text-sm font-semibold text-[#13201C]">
                          {m.nama_barang}
                        </p>
                        <p className="text-[#5A6B65]">{m.kategori}</p>
                      </td>
                      <td className="py-3.5 px-4 text-xs max-w-md">
                        <p className="text-[#13201C]">{m.keterangan}</p>
                        {m.pencatat_nama && (
                          <p className="mt-0.5 text-[11px] text-[#5A6B65]">
                            Dicatat oleh: {m.pencatat_nama}
                          </p>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-[#1F7A4D] whitespace-nowrap">
                        + {m.jumlah_masuk} {m.satuan}
                      </td>
                      {canManage && (
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          {!m.is_auto_donasi && (
                            <Button
                              type="button"
                              variant="outline-red"
                              size="xs"
                              disabled={loading}
                              onClick={() => onRequestDeleteMasuk(m)}
                              title="Hapus Riwayat Masuk Manual"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Konten Sub-Tab 3: Riwayat Barang Keluar */}
      {subTab === "keluar" && (
        <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8E5] bg-[#F5F7F6] text-xs font-semibold text-[#5A6B65] uppercase">
                  <th className="py-3.5 px-4">Tanggal Keluar</th>
                  <th className="py-3.5 px-4">Nama Barang</th>
                  <th className="py-3.5 px-4">Peruntukan Pemakaian</th>
                  <th className="py-3.5 px-4 text-right">Jumlah Keluar</th>
                  {canManage && (
                    <th className="py-3.5 px-4 text-right">Aksi</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8E5] text-sm">
                {filteredKeluar.length === 0 ? (
                  <tr>
                    <td
                      colSpan={canManage ? 5 : 4}
                      className="py-10 text-center text-sm text-[#5A6B65]"
                    >
                      Belum ada catatan pemakaian logistik keluar.
                    </td>
                  </tr>
                ) : (
                  filteredKeluar.map((k) => (
                    <tr
                      key={k.id_logistik_keluar}
                      className="transition-colors duration-200 hover:bg-[#F5F7F6]"
                    >
                      <td className="py-3.5 px-4 text-xs font-semibold text-[#13201C]">
                        {k.tanggal_keluar_display}
                      </td>
                      <td className="py-3.5 px-4 text-xs">
                        <p className="text-sm font-semibold text-[#13201C]">
                          {k.nama_barang}
                        </p>
                        <p className="text-[#5A6B65]">{k.kategori}</p>
                      </td>
                      <td className="py-3.5 px-4 text-xs max-w-md">
                        <p className="text-[#13201C]">{k.peruntukan}</p>
                        {k.pencatat_nama && (
                          <p className="mt-0.5 text-[11px] text-[#5A6B65]">
                            Dicatat oleh: {k.pencatat_nama}
                          </p>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-[#B42318] whitespace-nowrap">
                        - {k.jumlah_keluar} {k.satuan}
                      </td>
                      {canManage && (
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <Button
                            type="button"
                            variant="outline-red"
                            size="xs"
                            disabled={loading}
                            onClick={() => onRequestDeleteKeluar(k)}
                            title="Batalkan Pemakaian & Kembalikan Stok"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
