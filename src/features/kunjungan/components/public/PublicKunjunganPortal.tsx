"use client";

import { useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  MailCheck,
  Search,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PublicKunjunganForm } from "./PublicKunjunganForm";
import { PublicKunjunganTracker } from "./PublicKunjunganTracker";

interface PublicKunjunganPortalProps {
  initialTicketCode?: string;
}

export function PublicKunjunganPortal({
  initialTicketCode = "",
}: PublicKunjunganPortalProps) {
  const [activeTab, setActiveTab] = useState<"ajukan" | "cek">(
    initialTicketCode ? "cek" : "ajukan",
  );
  const [trackerCode, setTrackerCode] = useState(initialTicketCode);

  function handleSwitchToTracker(kodeTiket: string) {
    setTrackerCode(kodeTiket);
    setActiveTab("cek");
  }

  return (
    <div className="w-full">
      <ScrollReveal>
        <div className="grid gap-8 border-b border-[#E2E8E5] pb-10 md:grid-cols-2 md:items-end">
          <div>
            <span className="mb-5 block h-[2px] w-14 bg-[#C9A24A]" />
            <h2 className="font-editorial text-4xl leading-[1.05] font-semibold text-[#13201C] sm:text-5xl">
              Jadwal Kunjungan Panti Asuhan
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#5A6B65] sm:text-base">
            Ajukan permohonan kunjungan sosial atau penyerahan donasi langsung
            untuk memperoleh e-tiket terverifikasi.
          </p>
        </div>
      </ScrollReveal>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* KOLOM KIRI: Alur & Tata Tertib Kunjungan */}
        <ScrollReveal className="lg:col-span-4">
          <div className="space-y-6 rounded-3xl border border-[#E2E8E5] bg-white p-6 shadow-[0_18px_48px_-28px_rgba(14,31,26,0.22)] sm:p-7">
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#13201C]">
                Alur Layanan Kunjungan
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5A6B65] sm:text-sm">
                Penjadwalan dilakukan secara daring agar kegiatan bersama anak
                asuh berjalan tertib dan tidak bentrok.
              </p>
            </div>

            <ol className="space-y-4 border-t border-[#E2E8E5] pt-5 text-xs sm:text-sm">
              <li className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C9A24A] text-xs font-bold text-[#8A6A1F]">
                  1
                </span>
                <div>
                  <span className="block font-bold text-[#13201C]">
                    Isi Formulir Permohonan
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-[#5A6B65]">
                    Tentukan tanggal, jam kedatangan, estimasi rombongan, dan
                    rencana kegiatan.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C9A24A] text-xs font-bold text-[#8A6A1F]">
                  2
                </span>
                <div>
                  <span className="block font-bold text-[#13201C]">
                    Verifikasi Pengurus Panti
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-[#5A6B65]">
                    Pengurus memeriksa ketersediaan jadwal dan mengirimkan
                    konfirmasi ke email Anda.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1F4A3D] text-xs font-bold text-white">
                  3
                </span>
                <div>
                  <span className="block font-bold text-[#13201C]">
                    Tunjukkan Kode E-Tiket
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-[#5A6B65]">
                    Simpan kode tiket untuk memantau status persetujuan atau
                    mencetak bukti e-tiket.
                  </span>
                </div>
              </li>
            </ol>

            <div className="space-y-2 rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6] p-4 text-xs text-[#13201C]">
              <div className="flex items-center gap-2 font-bold">
                <Clock className="h-4 w-4 text-[#8A6A1F]" />
                <span>Waktu Operasional Tamu</span>
              </div>
              <p className="text-[#5A6B65]">
                Senin – Minggu, pukul{" "}
                <strong className="text-[#13201C]">08.00 – 17.00 WITA</strong>.
              </p>
              <div className="flex items-center gap-2 pt-1 text-[11px] font-medium text-[#1F4A3D]">
                <MailCheck className="h-3.5 w-3.5 shrink-0" />
                <span>Notifikasi otomatis dikirim ke email aktif Anda.</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* KOLOM KANAN: Tab Switcher & Form / Tracker */}
        <ScrollReveal delay={120} className="lg:col-span-8">
          <div className="rounded-3xl border border-[#E2E8E5] bg-white p-6 shadow-[0_24px_64px_-28px_rgba(14,31,26,0.25)] sm:p-8">
            <div className="mb-7 flex flex-wrap gap-2 rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6] p-1.5">
              <button
                type="button"
                onClick={() => setActiveTab("ajukan")}
                className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full py-2.5 px-4 text-xs font-bold transition-all duration-200 sm:text-sm ${
                  activeTab === "ajukan"
                    ? "bg-[#1F4A3D] text-white"
                    : "text-[#5A6B65] hover:text-[#13201C]"
                }`}
              >
                <CalendarCheck className="h-4 w-4" />
                Ajukan Kunjungan Baru
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("cek")}
                className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full py-2.5 px-4 text-xs font-bold transition-all duration-200 sm:text-sm ${
                  activeTab === "cek"
                    ? "bg-[#1F4A3D] text-white"
                    : "text-[#5A6B65] hover:text-[#13201C]"
                }`}
              >
                <Search className="h-4 w-4" />
                Cek Status & E-Tiket
              </button>
            </div>

            {activeTab === "ajukan" ? (
              <PublicKunjunganForm onSwitchToTracker={handleSwitchToTracker} />
            ) : (
              <PublicKunjunganTracker
                key={trackerCode}
                initialCode={trackerCode}
              />
            )}

            <div className="mt-7 flex items-center gap-2 border-t border-[#E2E8E5] pt-4 text-xs text-[#5A6B65]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F4A3D]" />
              <span>
                Data kunjungan hanya digunakan untuk keperluan administrasi dan
                penyambutan tamu panti asuhan.
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
