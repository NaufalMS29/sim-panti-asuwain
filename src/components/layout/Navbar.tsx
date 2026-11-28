"use client";

import { useTransition } from "react";
import { Menu, LogOut, Loader2 } from "lucide-react";
import { logoutAction } from "@/features/auth/actions/auth.actions";
import type { RoleName } from "@/features/auth/types/auth.types";

interface NavbarProps {
  user: {
    name: string;
    username: string;
    role: RoleName;
  };
  onOpenSidebar: () => void;
}

export function Navbar({ user, onOpenSidebar }: NavbarProps) {
  const [isPending, startTransition] = useTransition();

  const handleLogout = () => {
    startTransition(async () => {
      await logoutAction();
    });
  };

  return (
    <header className="sticky top-0 z-20 h-16 bg-white border-b border-[#E2E8E5] px-4 sm:px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Buka menu navigasi"
          className="p-2 rounded-full text-[#5A6B65] hover:bg-[#F5F7F6] hover:text-[#13201C] lg:hidden cursor-pointer transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h2 className="font-editorial text-lg font-semibold text-[#13201C]">
            Sistem Informasi Manajemen Panti
          </h2>
          <p className="text-xs text-[#5A6B65] hidden sm:block">
            Selamat datang kembali,{" "}
            <span className="font-medium text-[#13201C]">{user.name}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right hidden md:block">
          <p className="text-xs font-semibold text-[#13201C]">{user.name}</p>
          <p className="text-[11px] text-[#5A6B65]">@{user.username}</p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={isPending}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-[#B42318] bg-[#FEF3F2] hover:bg-[#FEE4E2] border border-[#B42318]/20 disabled:opacity-60 transition-all duration-200 active:scale-[0.99] cursor-pointer"
        >
          {isPending ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <LogOut className="w-3.5 h-3.5" />
          )}
          Keluar
        </button>
      </div>
    </header>
  );
}
