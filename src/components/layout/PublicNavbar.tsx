"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogIn, Menu, X } from "lucide-react";

interface PublicNavbarProps {
  namaPanti: string;
}

const NAV_LINKS = [
  { label: "Tentang Kami", href: "#tentang", id: "tentang" },
  { label: "Struktur", href: "#struktur", id: "struktur" },
  { label: "Kebutuhan", href: "#kebutuhan", id: "kebutuhan" },
  { label: "Kunjungan", href: "#kunjungan", id: "kunjungan" },
  { label: "Berita", href: "#berita", id: "berita" },
  { label: "Donasi", href: "#donasi", id: "donasi" },
  { label: "Kegiatan", href: "#kegiatan", id: "kegiatan" },
];

export function PublicNavbar({ namaPanti }: PublicNavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (y / docHeight) * 100)));
      }
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const elements = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px" },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  function handleLogoClick(e: React.MouseEvent<HTMLAnchorElement>) {
    setMobileOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      setActiveSection("");
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#13201C]/10 bg-white/85 shadow-[0_8px_32px_-16px_rgba(14,31,26,0.2)] backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1180px] items-center justify-between px-4 sm:px-6">
        {/* Logo -> Kembali ke Beranda */}
        <Link
          href="/"
          onClick={handleLogoClick}
          title="Kembali ke Beranda"
          className="group flex items-center gap-3 text-[#13201C]"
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
              stroke="#1F4A3D"
              strokeWidth="2"
            />
            <path d="M21 15 27 21 21 27 15 21Z" fill="#1F4A3D" />
          </svg>
          <span className="leading-tight">
            <b className="font-editorial block text-xl font-bold tracking-tight text-[#13201C]">
              {namaPanti}
            </b>
            <small className="block text-[11px] font-medium text-[#5A6B65]">
              Lembaga Kesejahteraan Sosial Anak
            </small>
          </span>
        </Link>

        {/* Navigasi Desktop */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={pathname === "/" ? item.href : `/${item.href}`}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? "font-bold text-[#1F4A3D]"
                    : "text-[#13201C]/80 hover:text-[#13201C]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute right-0 -bottom-1 left-0 h-[1.5px] bg-[#C9A24A] transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Tombol Ujung Kanan */}
        <div className="hidden items-center sm:flex">
          <Link
            href="/login"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1F4A3D] px-5 text-sm font-bold text-white transition hover:bg-[#2B5E4E] active:scale-[0.98]"
          >
            <LogIn className="h-4 w-4 text-[#E2C47A]" />
            Masuk Portal
          </Link>
        </div>

        {/* Tombol Menu Mobile */}
        <button
          type="button"
          aria-label="Buka menu navigasi"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8E5] bg-white text-[#13201C] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Garis Progres Scroll */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-linear-to-r from-[#C9A24A] to-[#E2C47A] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Dropdown Mobile */}
      {mobileOpen && (
        <div className="border-t border-[#E2E8E5] bg-white/95 px-4 pt-2 pb-5 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={pathname === "/" ? item.href : `/${item.href}`}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#E2E8E5] py-3 text-sm font-medium text-[#13201C] hover:text-[#1F4A3D]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <Link
            href="/login"
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1F4A3D] px-5 text-sm font-bold text-white"
          >
            <LogIn className="h-4 w-4 text-[#E2C47A]" />
            Masuk Portal
          </Link>
        </div>
      )}
    </header>
  );
}
