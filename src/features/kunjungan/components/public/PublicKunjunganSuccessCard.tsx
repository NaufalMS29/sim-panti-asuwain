"use client";

import { useState } from "react";
import { CheckCircle2, Clock, Copy, Check } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { JadwalKunjunganDTO } from "../../types/kunjungan.types";

interface PublicKunjunganSuccessCardProps {
  ticket: JadwalKunjunganDTO;
  onTrackTicket: (kodeTiket: string) => void;
  onCreateAnother: () => void;
}

export function PublicKunjunganSuccessCard({
  ticket,
  onTrackTicket,
  onCreateAnother,
}: PublicKunjunganSuccessCardProps) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(ticket.kode_tiket);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-6 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
        <CheckCircle2 className="h-8 w-8" />
      </div>

      <div>
        <h2 className="text-xl font-bold text-stone-900">
          Pengajuan Jadwal Kunjungan Terkirim
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Bukti pengajuan telah dikirimkan ke email{" "}
          <span className="font-semibold text-stone-900">
            {ticket.email_pengunjung}
          </span>
          . Simpan kode tiket berikut untuk memantau status verifikasi:
        </p>
      </div>

      <div className="mx-auto max-w-md rounded-2xl border-2 border-dashed border-teal-800/30 bg-[#FAF8F5] p-5">
        <span className="block text-[11px] font-semibold tracking-wider text-amber-800 uppercase">
          Kode Tiket Kunjungan
        </span>
        <div className="mt-2 flex items-center justify-center gap-3">
          <span className="font-mono text-2xl font-bold tracking-widest text-teal-950">
            {ticket.kode_tiket}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-teal-800 hover:text-teal-900"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Tersalin
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Salin
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-md space-y-2 rounded-xl border border-stone-200 bg-[#FAF8F5] p-4 text-left text-xs text-stone-700">
        <div className="flex justify-between">
          <span className="text-stone-500">Penanggung Jawab</span>
          <span className="font-semibold text-stone-900">
            {ticket.nama_pengunjung}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-stone-500">Rencana Kedatangan</span>
          <span className="font-semibold text-stone-900">
            {ticket.tanggal_rencana} &bull; {ticket.jam_rencana} WIB
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-stone-500">Jumlah Rombongan</span>
          <span className="font-semibold text-stone-900">
            {ticket.jumlah_rombongan} orang
          </span>
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="text-stone-500">Status Saat Ini</span>
          <Badge variant="amber" icon={<Clock className="h-3 w-3" />}>
            Menunggu Verifikasi
          </Badge>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => onTrackTicket(ticket.kode_tiket)}
          className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-teal-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-teal-800 sm:text-sm"
        >
          Pantau Status Tiket Ini
        </button>
        <button
          type="button"
          onClick={onCreateAnother}
          className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-xs font-semibold text-stone-800 transition hover:border-teal-800 hover:text-teal-900 sm:text-sm"
        >
          Ajukan Jadwal Lain
        </button>
      </div>
    </div>
  );
}
