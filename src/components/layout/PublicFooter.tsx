"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";

interface PublicFooterProps {
  namaPanti: string;
  alamat: string;
  emailResmi: string;
  noWaResmi: string;
  waUrl: string;
}

export function PublicFooter({
  namaPanti,
  alamat,
  emailResmi,
  noWaResmi,
  waUrl,
}: PublicFooterProps) {
  const pathname = usePathname();

  function handleBackToTop(e: React.MouseEvent<HTMLAnchorElement>) {
    if (pathname === "/") {
      e.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <footer className="relative w-full overflow-hidden bg-[#0E1F1A] text-sm text-[#B4C6BE]">
      {/* CTA Penutup */}
      <div className="border-b border-white/10 py-20 text-center">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <span className="mx-auto mb-6 block h-[2px] w-14 bg-[#C9A24A]" />
          <h2 className="font-editorial mx-auto max-w-[20ch] text-4xl leading-[1.08] font-semibold text-white sm:text-5xl">
            Satu donasi kecil, satu langkah lebih dekat ke sekolah.
          </h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-sm leading-relaxed text-[#B4C6BE] sm:text-base">
            Setiap kontribusi tercatat dalam sistem panti untuk mendukung
            pendidikan, pengasuhan, dan masa depan anak asuh.
          </p>
          <div className="mt-8">
            <a
              href="#donasi"
              className="btn-gold-shine inline-flex h-[52px] items-center justify-center rounded-full px-8 text-sm font-bold sm:text-base"
            >
              Donasi sekarang
            </a>
          </div>
        </div>
      </div>

      {/* Kolom Footer */}
      <div className="mx-auto grid max-w-[1180px] gap-10 px-4 pt-16 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link
            href="/"
            onClick={handleBackToTop}
            title="Kembali ke Beranda"
            className="group inline-flex items-center gap-3 text-white"
          >
            <svg
              width="40"
              height="40"
              viewBox="0 0 42 42"
              aria-hidden="true"
              className="shrink-0 transition-transform duration-300 group-hover:scale-105"
            >
              <circle
                cx="21"
                cy="21"
                r="20"
                fill="none"
                stroke="#C9A24A"
                strokeWidth="1.5"
              />
              <path
                d="M21 8 34 21 21 34 8 21Z"
                fill="none"
                stroke="#C9A24A"
                strokeWidth="2"
              />
              <path d="M21 15 27 21 21 27 15 21Z" fill="#fff" />
            </svg>
            <span className="leading-tight">
              <b className="font-editorial block text-xl font-bold text-white transition-colors group-hover:text-[#E2C47A]">
                {namaPanti}
              </b>
              <small className="block text-xs text-[#B4C6BE]">
                Lembaga Kesejahteraan Sosial Anak
              </small>
            </span>
          </Link>
          <p className="mt-4 max-w-[40ch] text-xs leading-relaxed text-[#B4C6BE]">
            Sistem Informasi Manajemen & Layanan Publik Panti Asuhan untuk
            transparansi donasi, informasi kebutuhan anak asuh, dan koordinasi
            kunjungan sosial.
          </p>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-xs font-bold tracking-wider text-[#E2C47A] uppercase">
            Kontak & Lokasi
          </h3>
          <ul className="mt-4 space-y-3 text-xs text-[#B4C6BE]">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24A]" />
              <span>{alamat}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#C9A24A]" />
              <a
                href={`mailto:${emailResmi}`}
                className="text-white transition hover:text-[#E2C47A]"
              >
                {emailResmi}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#C9A24A]" />
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white transition hover:text-[#E2C47A]"
              >
                {noWaResmi}
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-bold tracking-wider text-[#E2C47A] uppercase">
            Akses Cepat
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs font-medium">
            <li>
              <Link
                href="/#kunjungan"
                className="text-white transition hover:text-[#E2C47A]"
              >
                Pengajuan & Cek Tiket Kunjungan
              </Link>
            </li>
            <li>
              <Link
                href="/login"
                className="text-white transition hover:text-[#E2C47A]"
              >
                Portal Donatur & Pengurus
              </Link>
            </li>
            <li>
              <Link
                href="/#kebutuhan"
                className="text-white transition hover:text-[#E2C47A]"
              >
                Daftar Kebutuhan Panti
              </Link>
            </li>
            <li>
              <Link
                href="/#donasi"
                className="text-white transition hover:text-[#E2C47A]"
              >
                Rekening & QRIS Donasi
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-14 max-w-[1180px] px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-[#B4C6BE] sm:flex-row">
          <span>
            &copy; {new Date().getFullYear()} {namaPanti}. Seluruh hak cipta
            dilindungi.
          </span>

          <Link
            href="/"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-[#E2C47A]"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
