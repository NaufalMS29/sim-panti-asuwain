"use client";

import { Search } from "lucide-react";
import { FormInput, FormSelect } from "@/components/ui";
import { formatEnumLabel } from "../../utils/donasi.utils";

interface DonaturFilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  tipeFilter: string;
  onTipeFilterChange: (val: string) => void;
  tipeDonaturOptions: string[];
}

export function DonaturFilterBar({
  search,
  onSearchChange,
  tipeFilter,
  onTipeFilterChange,
  tipeDonaturOptions,
}: DonaturFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#E2E8E5] bg-white p-4 shadow-sm sm:flex-row">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute top-1/2 left-3 z-10 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
        <FormInput
          type="text"
          aria-label="Cari data donatur"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari nama donatur, nomor telepon, email, atau alamat..."
          className="pl-9"
        />
      </div>

      <div className="sm:w-48">
        <FormSelect
          value={tipeFilter}
          onChange={(e) => onTipeFilterChange(e.target.value)}
        >
          <option value="semua">Semua Tipe Donatur</option>
          {tipeDonaturOptions.map((opt) => (
            <option key={opt} value={opt}>
              {formatEnumLabel(opt)}
            </option>
          ))}
        </FormSelect>
      </div>
    </div>
  );
}
