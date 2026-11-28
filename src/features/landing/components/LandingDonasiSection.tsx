"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  CreditCard,
  LogIn,
  MessageCircle,
  QrCode,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface LandingDonasiSectionProps {
  namaPanti: string;
  noRekeningBank: string;
  qrCodeQris: string | null;
  waUrl: string;
}

export function LandingDonasiSection({
  namaPanti,
  noRekeningBank,
  qrCodeQris,
  waUrl,
}: LandingDonasiSectionProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyRekening() {
    if (!noRekeningBank) return;
    try {
      await navigator.clipboard.writeText(noRekeningBank);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Abaikan jika akses clipboard ditolak browser
    }
  }

  return (
    <section
      id="donasi"
      className="relative scroll-mt-20 overflow-hidden bg-[#0E1F1A] py-24 text-white lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-80 -left-56 h-[720px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgba(43,94,78,0.55),transparent)]"
      />

      <div className="relative z-10 mx-auto max-w-[1180px] px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Informasi Saluran Donasi */}
          <div className="space-y-6 lg:col-span-7">
            <ScrollReveal>
              <span className="mb-6 block h-[2px] w-14 bg-[#C9A24A]" />
              <h2 className="font-editorial text-4xl leading-tight font-semibold text-white sm:text-5xl">
                Dukung pendidikan & kesejahteraan anak asuh{" "}
                <span className="italic text-[#E2C47A]">{namaPanti}</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#B4C6BE] sm:text-base">
                Setiap donasi dicatat dalam sistem keuangan panti. Masuk ke
                Portal Donatur untuk mengunggah bukti transfer dan memantau
                riwayat kontribusi Anda.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="rounded-3xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-xs">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E2C47A]">
                  <CreditCard className="h-4 w-4" />
                  <span>Transfer Bank Resmi</span>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-base font-bold text-white sm:text-lg">
                    {noRekeningBank ||
                      "Nomor rekening belum diatur oleh pengurus"}
                  </p>

                  {noRekeningBank && (
                    <button
                      type="button"
                      onClick={handleCopyRekening}
                      className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-white/30 px-4 text-xs font-bold text-white transition hover:border-[#C9A24A] hover:text-[#E2C47A]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Salin nomor
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={180}>
              <div className="flex flex-wrap gap-3.5 pt-1">
                <Link
                  href="/login"
                  className="btn-gold-shine inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-7 text-sm font-bold"
                >
                  <LogIn className="h-4 w-4" />
                  Konfirmasi via Portal Donatur
                </Link>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-white/35 px-6 text-sm font-bold text-white transition hover:border-[#C9A24A] hover:text-[#E2C47A]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Hubungi Pengurus (WhatsApp)
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Kartu QRIS */}
          <div className="lg:col-span-5">
            <ScrollReveal direction="left" delay={140}>
              <div className="mx-auto max-w-sm rounded-3xl border border-white/12 bg-white p-6 text-center text-[#13201C]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF1EE] px-3.5 py-1 text-xs font-bold text-[#1F4A3D]">
                  <QrCode className="h-3.5 w-3.5 text-[#8A6A1F]" />
                  Scan QRIS Resmi
                </span>

                {qrCodeQris ? (
                  <div className="mt-4 overflow-hidden rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6] p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={qrCodeQris}
                      alt={`QRIS ${namaPanti}`}
                      className="mx-auto h-64 w-64 object-contain"
                    />
                  </div>
                ) : (
                  <div className="mt-4 flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-[#E2E8E5] bg-[#F5F7F6] p-6 text-[#5A6B65]">
                    <QrCode className="h-12 w-12 opacity-40" />
                    <p className="mt-2 text-xs">
                      Gambar QRIS belum diunggah di pengaturan CMS.
                    </p>
                  </div>
                )}

                <p className="mt-3 text-xs text-[#5A6B65]">
                  Mendukung pembayaran melalui seluruh aplikasi mobile banking &
                  dompet digital (QRIS).
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
