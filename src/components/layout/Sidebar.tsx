"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  Baby,
  HeartHandshake,
  HandCoins,
  Wallet,
  Package,
  CalendarDays,
  Newspaper,
  UserCircle,
  X,
  Building2,
  GraduationCap,
  FileText,
  Scale,
} from "lucide-react";
import type { NavMenuItem, SidebarIconKey } from "@/lib/rbac";
import type { RoleName } from "@/features/auth/types/auth.types";

const ICON_MAP: Record<
  SidebarIconKey,
  React.ComponentType<{ className?: string }>
> = {
  dashboard: LayoutDashboard,
  users: Users,
  pengurus: ShieldCheck,
  anak: Baby,
  alumni: GraduationCap,
  donatur: HeartHandshake,
  donasi: HandCoins,
  keuangan: Wallet,
  inventaris: Package,
  kegiatan: CalendarDays,
  berita: Newspaper,
  profil: UserCircle,
  berkas: FileText,
  cms: Building2,
  legalitas: Scale,
};

interface SidebarProps {
  menus: NavMenuItem[];
  role: RoleName;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ menus, role, isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay Gelap untuk Layar Mobile */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-[#0E1F1A]/60 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-64 bg-[radial-gradient(ellipse_at_top,_#2B5E4E_0%,_#0E1F1A_48%)] text-white border-r border-white/10 flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header Brand Panti */}
        <div className="h-16 px-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-[#C9A24A]/50 bg-white p-0.5">
              <Image
                src="/images/Logo-Panti-1.png"
                alt="Logo Panti Asuhan Asuwain Timor"
                fill
                sizes="40px"
                unoptimized
                priority
                className="object-contain"
              />
            </div>
            <div className="leading-tight">
              <p className="font-editorial text-lg font-semibold text-white">
                SIM Panti Asuhan
              </p>
              <p className="text-[11px] font-medium text-[#E2C47A]">
                Asuwain Timor
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu"
            className="p-1.5 rounded-full text-white/70 hover:bg-white/10 hover:text-white lg:hidden cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Badge Peran Aktif */}
        <div className="px-4 py-3 border-b border-white/10 bg-[#0E1F1A]/35">
          <p className="text-[10px] uppercase tracking-wider font-semibold text-white/55">
            Hak Akses Aktif
          </p>
          <span className="mt-1 inline-block px-2.5 py-1 rounded-full text-xs font-semibold bg-[#C9A24A]/15 text-[#E2C47A] border border-[#C9A24A]/35">
            {role}
          </span>
        </div>

        {/* Daftar Menu Dinamis */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {menus.map((item) => {
            const Icon = ICON_MAP[item.icon] || LayoutDashboard;
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? "bg-[#1F4A3D] text-white shadow-sm"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-[#E2C47A]" : "text-white/55"
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer Sidebar */}
        <div className="p-4 border-t border-white/10 text-[11px] text-white/50 text-center">
          &copy; 2026 Panti Asuhan Asuwain Timor
        </div>
      </aside>
    </>
  );
}
