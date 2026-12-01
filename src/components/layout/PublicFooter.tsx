"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ExternalLink, Mail, MapPin, Phone } from "lucide-react";

interface PublicFooterProps {
  namaPanti: string;
  alamat: string;
  emailResmi: string;
  noWaResmi: string;
  waUrl: string;
}

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/Panti+Asuhan+Asuwain+Timor/@-6.4379681,106.831341,17z/data=!3m1!4b1!4m6!3m5!1s0x2e69ea3c6c5d9e1f:0x8ba1478eab4882b5!8m2!3d-6.4379734!4d106.8339159!16s%2Fg%2F11cn3bxh8p?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D";

const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.6578641367396!2d106.83134097575925!3d-6.437968062956675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69ea3c6c5d9e1f%3A0x8ba1478eab4882b5!2sPanti%20Asuhan%20Asuwain%20Timor!5e0!3m2!1sid!2sid!4v1796131999066!5m2!1sid!2sid";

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
        {/* Kolom 1: Identitas Panti */}
        <div className="md:col-span-5">
          <Link
            href="/"
            onClick={handleBackToTop}
            title="Kembali ke Beranda"
            className="group inline-flex items-center gap-3 text-white"
          >
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#C9A24A]/60 bg-white p-1 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/Logo-Panti-1.png"
                alt={`Logo ${namaPanti}`}
                fill
                sizes="56px"
                unoptimized
                className="object-contain"
              />
            </div>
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

        {/* Kolom 2: Kontak & Lokasi */}
        <div className="md:col-span-4">
          <h3 className="text-xs font-bold tracking-wider text-[#E2C47A] uppercase">
            Kontak & Lokasi
          </h3>
          <ul className="mt-4 space-y-3 text-xs text-[#B4C6BE]">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24A]" />
              <div className="space-y-1">
                <span className="block">{alamat}</span>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#E2C47A] transition hover:underline"
                >
                  <span>Buka di Google Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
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

        {/* Kolom 3: Akses Cepat */}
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

      {/* Peta Lokasi Lebar Penuh */}
      <div className="mx-auto mt-10 max-w-[1180px] px-4 sm:px-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-xs font-bold tracking-wider text-[#E2C47A] uppercase">
            Peta Lokasi
          </h3>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-white transition hover:text-[#E2C47A]"
          >
            <span>Lihat Peta Lebih Besar</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#C9A24A]" />
          </a>
        </div>
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-md">
          <iframe
            src={GOOGLE_MAPS_EMBED_URL}
            title={`Peta Lokasi ${namaPanti}`}
            className="h-64 w-full sm:h-72"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-12 max-w-[1180px] px-4 sm:px-6">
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
