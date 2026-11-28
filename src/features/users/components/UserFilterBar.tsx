"use client";

import { Search } from "lucide-react";
import { FormSelect } from "@/components/ui";
import type { RoleOption } from "../types/users.types";

interface UserFilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  roleFilter: string;
  onRoleFilterChange: (val: string) => void;
  authFilter: "semua" | "google" | "lokal";
  onAuthFilterChange: (val: "semua" | "google" | "lokal") => void;
  roles: RoleOption[];
}

export function UserFilterBar({
  search,
  onSearchChange,
  roleFilter,
  onRoleFilterChange,
  authFilter,
  onAuthFilterChange,
  roles,
}: UserFilterBarProps) {
  return (
    <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#E2E8E5] bg-white p-4 md:grid-cols-12">
      <div className="relative md:col-span-6">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Cari akun pengguna"
          placeholder="Cari username, email, atau nama profil..."
          className="w-full rounded-full border border-[#E2E8E5] bg-[#F5F7F6] py-2.5 pl-9 pr-4 text-sm text-[#13201C] placeholder:text-[#5A6B65] focus:border-[#1F4A3D]/40 focus:outline-none focus:ring-4 focus:ring-[#1F4A3D]/10"
        />
      </div>

      <div className="md:col-span-3">
        <FormSelect
          value={roleFilter}
          onChange={(e) => onRoleFilterChange(e.target.value)}
          aria-label="Filter role pengguna"
        >
          <option value="semua">Semua Role</option>
          {roles.map((r) => (
            <option key={r.id_role} value={String(r.id_role)}>
              {r.nama_role}
            </option>
          ))}
        </FormSelect>
      </div>

      <div className="md:col-span-3">
        <FormSelect
          value={authFilter}
          onChange={(e) =>
            onAuthFilterChange(e.target.value as "semua" | "google" | "lokal")
          }
          aria-label="Filter metode login"
        >
          <option value="semua">Semua Metode Login</option>
          <option value="lokal">Username / Password</option>
          <option value="google">Tertaut Google OAuth</option>
        </FormSelect>
      </div>
    </div>
  );
}
