import Link from "next/link";
import { ArrowLeft, BookOpen, CalendarCheck, ShieldCheck } from "lucide-react";

interface AuthSplitLayoutProps {
  children: React.ReactNode;
  maxWidthClass?: string;
}

export function AuthSplitLayout({
  children,
  maxWidthClass = "max-w-md",
}: AuthSplitLayoutProps) {
  return (
    <div className="grid min-h-screen w-full bg-[#F5F7F6] lg:grid-cols-2">
      {/* PANEL KIRI: Profil & Informasi Panti */}
      <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-white/10 bg-[#0E1F1A] p-10 text-white lg:flex xl:p-14">
        {/* Radial Hijau Hutan Tua */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-48 -right-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(43,94,78,0.65),rgba(14,31,26,0))]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -left-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(31,74,61,0.5),rgba(14,31,26,0))]"
        />

        {/* Header Brand & Tombol Kembali */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <Link href="/" className="group flex items-center gap-3 text-white">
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
            <div className="leading-tight">
              <span className="font-editorial block text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#E2C47A]">
                Panti Asuhan Asuwain Timor
              </span>
              <span className="block text-xs text-[#B4C6BE]">
                Lembaga Kesejahteraan Sosial Anak
              </span>
            </div>
          </Link>

          <Link
            href="/"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.04] px-4 text-xs font-bold text-white transition-all duration-300 hover:border-[#C9A24A] hover:text-[#E2C47A]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#E2C47A]" />
            Beranda
          </Link>
        </div>

        {/* Konten Utama Tentang Panti */}
        <div className="relative z-10 my-auto max-w-lg space-y-6 py-10">
          <p className="inline-flex items-center gap-3 text-xs font-bold tracking-widest text-[#E2C47A] uppercase">
            <i className="block h-[1.5px] w-8 bg-[#C9A24A]" />
            <span>Portal Resmi Donatur & Pengurus</span>
          </p>

          <h2 className="font-editorial text-4xl leading-[1.04] font-semibold text-white xl:text-5xl">
            Merawat Harapan, Membangun{" "}
            <span className="italic text-[#E2C47A]">Masa Depan</span> Anak Asuh
          </h2>

          <p className="text-sm leading-relaxed text-[#B4C6BE] sm:text-base">
            Panti Asuhan Asuwain Timor hadir sebagai rumah pengasuhan,
            pendidikan, dan pembinaan karakter bagi anak-anak yatim, piatu, dan
            kurang mampu dengan tata kelola yang akuntabel.
          </p>

          {/* 3 Pilar Layanan */}
          <div className="space-y-3.5 pt-2">
            <div className="group flex items-start gap-3.5 rounded-2xl border border-white/12 bg-white/[0.04] p-4 backdrop-blur-xs transition-colors duration-300 hover:border-[#C9A24A]/45 hover:bg-white/[0.07]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C9A24A]/50 text-[#E2C47A] transition-colors duration-300 group-hover:bg-[#1F4A3D] group-hover:text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">
                  Transparansi Donasi & Penyaluran
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#B4C6BE]">
                  Pantau riwayat donasi dana maupun barang beserta bukti
                  verifikasi resmi langsung dari akun Anda.
                </p>
              </div>
            </div>

            <div className="group flex items-start gap-3.5 rounded-2xl border border-white/12 bg-white/[0.04] p-4 backdrop-blur-xs transition-colors duration-300 hover:border-[#C9A24A]/45 hover:bg-white/[0.07]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C9A24A]/50 text-[#E2C47A] transition-colors duration-300 group-hover:bg-[#1F4A3D] group-hover:text-white">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">
                  Pendidikan & Pembinaan Berkelanjutan
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#B4C6BE]">
                  Dukungan penuh untuk pendidikan formal, kesehatan, dan
                  pengembangan keterampilan anak asuh.
                </p>
              </div>
            </div>

            <div className="group flex items-start gap-3.5 rounded-2xl border border-white/12 bg-white/[0.04] p-4 backdrop-blur-xs transition-colors duration-300 hover:border-[#C9A24A]/45 hover:bg-white/[0.07]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C9A24A]/50 text-[#E2C47A] transition-colors duration-300 group-hover:bg-[#1F4A3D] group-hover:text-white">
                <CalendarCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">
                  Koordinasi Silaturahmi & Bakti Sosial
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#B4C6BE]">
                  Terhubung langsung dengan pengurus lembaga untuk kegiatan
                  sosial dan santunan rutin.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Panel Kiri */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#B4C6BE]">
          <span>
            &copy; {new Date().getFullYear()} Panti Asuhan Asuwain Timor
          </span>
          <span>Sistem Informasi Manajemen Panti</span>
        </div>
      </aside>

      {/* PANEL KANAN: Area Form Login / Register */}
      <main className="flex min-h-screen flex-col justify-between bg-[#F5F7F6] px-5 py-6 sm:px-10 lg:px-14 lg:py-10">
        {/* Header Mobile */}
        <div className="flex items-center justify-between border-b border-[#E2E8E5] pb-4 lg:hidden">
          <Link href="/" className="flex items-center gap-2.5 text-[#13201C]">
            <svg width="36" height="36" viewBox="0 0 42 42" aria-hidden="true">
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
                stroke="#1F4A3D"
                strokeWidth="2"
              />
              <path d="M21 15 27 21 21 27 15 21Z" fill="#1F4A3D" />
            </svg>
            <span className="font-editorial text-lg font-bold text-[#13201C]">
              Panti Asuhan Asuwain Timor
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex h-9 items-center gap-1 rounded-full border border-[#E2E8E5] bg-white px-3.5 text-xs font-bold text-[#13201C] transition hover:border-[#1F4A3D]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#8A6A1F]" />
            Beranda
          </Link>
        </div>

        {/* Container Form */}
        <div className="my-auto flex w-full justify-center py-8">
          <div
            className={`w-full ${maxWidthClass} rounded-3xl border border-[#13201C]/8 bg-white p-6 shadow-[0_24px_64px_-28px_rgba(14,31,26,0.22)] transition-all duration-300 sm:p-8`}
          >
            {children}
          </div>
        </div>

        {/* Footer Kecil Mobile */}
        <p className="text-center text-xs text-[#5A6B65] lg:hidden">
          &copy; {new Date().getFullYear()} Panti Asuhan Asuwain Timor
        </p>
      </main>
    </div>
  );
}
