"use client";

import { useState } from "react";
import { CheckCircle2, ExternalLink, XCircle } from "lucide-react";
import { Button, FormInput, Modal } from "@/components/ui";
import type { DonasiTransactionItem } from "../../types/donasi.types";
import {
  formatEnumLabel,
  formatRupiah,
  isPdfFile,
} from "../../utils/donasi.utils";

interface DonasiInspectVerifyModalProps {
  transaction: DonasiTransactionItem | null;
  canVerify: boolean;
  loading: boolean;
  onClose: () => void;
  onVerifyDecision: (
    id_donasi: number,
    decision: "terverifikasi" | "ditolak",
    catatan?: string,
  ) => Promise<void>;
}

export function DonasiInspectVerifyModal({
  transaction,
  canVerify,
  loading,
  onClose,
  onVerifyDecision,
}: DonasiInspectVerifyModalProps) {
  const [rejectReason, setRejectReason] = useState("");

  return (
    <Modal
      open={Boolean(transaction)}
      onClose={onClose}
      title={
        transaction
          ? `Detail Transaksi ${transaction.kode_donasi}`
          : "Detail Transaksi"
      }
      maxWidth="4xl"
    >
      {transaction && (
        <div className="space-y-4">
          <p className="-mt-1 text-sm text-[#5A6B65]">
            Pengirim: <strong>{transaction.nama_pengirim}</strong> •{" "}
            {transaction.tanggal_donasi_display}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2 rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6] p-4 text-xs">
                <p className="font-bold text-[#13201C] uppercase">
                  Ringkasan Transaksi
                </p>
                {transaction.jenis_donasi === "uang" &&
                transaction.donasi_uang ? (
                  <>
                    <p className="font-editorial text-2xl font-semibold text-[#1F4A3D]">
                      {formatRupiah(transaction.donasi_uang.nominal)}
                    </p>
                    <p className="text-[#5A6B65]">
                      Metode:{" "}
                      <strong>
                        {formatEnumLabel(
                          transaction.donasi_uang.metode_pembayaran,
                        )}
                      </strong>
                    </p>
                  </>
                ) : transaction.donasi_barang ? (
                  <>
                    <p className="font-editorial text-xl font-semibold text-[#13201C]">
                      {transaction.donasi_barang.nama_barang} (
                      {transaction.donasi_barang.jumlah}{" "}
                      {transaction.donasi_barang.satuan})
                    </p>
                    <p className="text-[#5A6B65]">
                      Kategori:{" "}
                      <strong>
                        {formatEnumLabel(
                          transaction.donasi_barang.kategori_barang,
                        )}
                      </strong>
                    </p>
                    <p className="text-[#5A6B65]">
                      Nomor Resi:{" "}
                      <span className="font-mono">
                        {transaction.donasi_barang.nomor_resi_ekspedisi || "-"}
                      </span>
                    </p>
                  </>
                ) : null}
                <p className="text-[#5A6B65]">
                  Publikasi:{" "}
                  <strong>
                    {transaction.is_anonim
                      ? "Anonim (Hamba Allah)"
                      : transaction.nama_pengirim}
                  </strong>
                </p>
                <p className="border-t border-[#E2E8E5] pt-2 text-[#5A6B65]">
                  Catatan: {transaction.catatan || "-"}
                </p>
              </div>

              {canVerify && transaction.status_verifikasi === "pending" && (
                <div className="space-y-3 rounded-2xl border border-[#E2C47A] bg-[#E2C47A]/20 p-4">
                  <p className="text-xs font-bold text-[#8A6A1F]">
                    Tindakan Verifikasi Pengurus
                  </p>

                  <Button
                    type="button"
                    variant="success"
                    loading={loading}
                    icon={<CheckCircle2 className="w-4 h-4" />}
                    onClick={() =>
                      onVerifyDecision(transaction.id_donasi, "terverifikasi")
                    }
                    className="w-full"
                  >
                    Setujui & Verifikasi Donasi
                  </Button>

                  <div className="space-y-2 border-t border-[#E2C47A] pt-3">
                    <FormInput
                      label="Alasan Penolakan (Jika Bukti Tidak Valid / Barang Tidak Sesuai)"
                      type="text"
                      placeholder="Contoh: Nominal pada bukti transfer berbeda..."
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                    />
                    <Button
                      type="button"
                      variant="danger"
                      loading={loading}
                      icon={<XCircle className="w-4 h-4" />}
                      onClick={() =>
                        onVerifyDecision(
                          transaction.id_donasi,
                          "ditolak",
                          rejectReason,
                        )
                      }
                      className="w-full"
                    >
                      Tolak Transaksi
                    </Button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex min-h-80 flex-col rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6] p-3">
              {transaction.bukti_pembayaran ? (
                <>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-[#13201C]">
                      Lampiran Bukti Pembayaran / Paket
                    </span>
                    <a
                      href={transaction.bukti_pembayaran}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F4A3D] hover:underline"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Buka Penuh
                    </a>
                  </div>
                  <div className="flex-1 flex items-center justify-center overflow-hidden">
                    {isPdfFile(transaction.bukti_pembayaran) ? (
                      <iframe
                        src={transaction.bukti_pembayaran}
                        title="Lampiran Bukti"
                        className="h-80 w-full rounded-2xl border border-[#E2E8E5] bg-white"
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={transaction.bukti_pembayaran}
                        alt="Lampiran Bukti"
                        className="max-h-80 rounded-2xl bg-white object-contain shadow-sm"
                      />
                    )}
                  </div>
                </>
              ) : (
                <div className="flex flex-1 items-center justify-center p-6 text-center text-sm text-[#5A6B65]">
                  Transaksi ini tidak memiliki lampiran file bukti.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
