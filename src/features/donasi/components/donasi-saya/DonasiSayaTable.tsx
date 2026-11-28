"use client";

import { CheckCircle2, Clock, Eye, XCircle } from "lucide-react";
import { Badge, Button } from "@/components/ui";
import type { DonasiTransactionItem } from "../../types/donasi.types";
import { formatEnumLabel, formatRupiah } from "../../utils/donasi.utils";

interface DonasiSayaTableProps {
  riwayat: DonasiTransactionItem[];
  onPreviewReceipt: (preview: { title: string; path: string }) => void;
}

export function DonasiSayaTable({
  riwayat,
  onPreviewReceipt,
}: DonasiSayaTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#E2E8E5] bg-[#F5F7F6] px-5 py-4">
        <h2 className="font-editorial text-xl font-semibold text-[#13201C]">
          Riwayat Donasi Saya ({riwayat.length})
        </h2>
      </div>

      {riwayat.length === 0 ? (
        <div className="p-10 text-center text-sm text-[#5A6B65]">
          Belum ada riwayat transaksi donasi yang tercatat pada akun Anda.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8E5] bg-[#F5F7F6] text-xs font-semibold text-[#5A6B65] uppercase">
                <th className="py-3 px-4">Kode & Tanggal</th>
                <th className="py-3 px-4">Rincian Donasi</th>
                <th className="py-3 px-4">Status Verifikasi</th>
                <th className="py-3 px-4 text-right">Lampiran</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8E5] text-sm">
              {riwayat.map((tx) => (
                <tr
                  key={tx.id_donasi}
                  className="transition-colors duration-200 hover:bg-[#F5F7F6]"
                >
                  <td className="py-3.5 px-4 text-xs">
                    <p className="font-mono font-bold text-[#1F4A3D]">
                      {tx.kode_donasi}
                    </p>
                    <p className="mt-0.5 text-[#5A6B65]">
                      {tx.tanggal_donasi_display}
                    </p>
                    {tx.is_anonim && (
                      <Badge variant="slate" className="mt-1 text-[10px]">
                        Anonim (Hamba Allah)
                      </Badge>
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-xs">
                    {tx.jenis_donasi === "uang" && tx.donasi_uang ? (
                      <div>
                        <p className="text-sm font-bold text-[#13201C]">
                          {formatRupiah(tx.donasi_uang.nominal)}
                        </p>
                        <p className="mt-0.5 text-[#5A6B65]">
                          Metode:{" "}
                          {formatEnumLabel(tx.donasi_uang.metode_pembayaran)}
                        </p>
                      </div>
                    ) : tx.donasi_barang ? (
                      <div>
                        <p className="font-bold text-[#13201C]">
                          {tx.donasi_barang.nama_barang} (
                          {tx.donasi_barang.jumlah} {tx.donasi_barang.satuan})
                        </p>
                        <p className="mt-0.5 text-[#5A6B65]">
                          Kategori:{" "}
                          {formatEnumLabel(tx.donasi_barang.kategori_barang)}
                          {tx.donasi_barang.nomor_resi_ekspedisi
                            ? ` • Resi: ${tx.donasi_barang.nomor_resi_ekspedisi}`
                            : ""}
                        </p>
                      </div>
                    ) : null}
                    {tx.catatan && (
                      <p className="mt-1 text-[11px] text-[#5A6B65]">
                        {tx.catatan}
                      </p>
                    )}
                  </td>

                  <td className="py-3.5 px-4">
                    {tx.status_verifikasi === "terverifikasi" && (
                      <Badge variant="emerald">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Terverifikasi
                      </Badge>
                    )}
                    {tx.status_verifikasi === "pending" && (
                      <Badge variant="amber">
                        <Clock className="w-3.5 h-3.5" />
                        Menunggu Verifikasi
                      </Badge>
                    )}
                    {tx.status_verifikasi === "ditolak" && (
                      <Badge variant="red">
                        <XCircle className="w-3.5 h-3.5" />
                        Ditolak
                      </Badge>
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    {tx.bukti_pembayaran ? (
                      <Button
                        type="button"
                        variant="outline-blue"
                        size="sm"
                        icon={<Eye className="w-3.5 h-3.5" />}
                        onClick={() =>
                          onPreviewReceipt({
                            title: `Lampiran ${tx.kode_donasi}`,
                            path: tx.bukti_pembayaran!,
                          })
                        }
                      >
                        Pratinjau
                      </Button>
                    ) : (
                      <span className="text-xs text-[#5A6B65]">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
