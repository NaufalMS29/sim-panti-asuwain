"use client";

import { Search } from "lucide-react";
import { FormSelect } from "@/components/ui";

interface PengurusFilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  jabatanFilter: string;
  onJabatanFilterChange: (val: string) => void;
  jabatanOptions: string[];
}

export function PengurusFilterBar({
  search,
  onSearchChange,
  jabatanFilter,
  onJabatanFilterChange,
  jabatanOptions,
}: PengurusFilterBarProps) {
  return (
    <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#E2E8E5] bg-white p-4 md:grid-cols-12">
      <div className="relative md:col-span-8">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Cari data pengurus"
          placeholder="Cari nama pengurus, jabatan, username, atau no. telepon..."
          className="w-full rounded-full border border-[#E2E8E5] bg-[#F5F7F6] py-2.5 pl-9 pr-4 text-sm text-[#13201C] placeholder:text-[#5A6B65] focus:border-[#1F4A3D]/40 focus:outline-none focus:ring-4 focus:ring-[#1F4A3D]/10"
        />
      </div>

      <div className="md:col-span-4">
        <FormSelect
          value={jabatanFilter}
          onChange={(e) => onJabatanFilterChange(e.target.value)}
          aria-label="Filter jabatan pengurus"
        >
          <option value="semua">
            Semua Jabatan
          </option>
          {jabatanOptions.map((jabatan) => (
            <option
              key={jabatan}
              value={jabatan}
            >
              {jabatan}
            </option>
          ))}
        </FormSelect>
      </div>
    </div>
  );
}
