"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  PackagePlus,
  Siren,
} from "lucide-react";
import { Button } from "@/components/ui";
import type { LogistikHabisPakaiItem } from "../../types/inventaris.types";
import { LOW_STOCK_THRESHOLD } from "../../utils/inventaris.utils";

interface LogistikStokAlertBannerProps {
  logistikList: LogistikHabisPakaiItem[];
  canManage: boolean;
  onQuickRestock: (id_logistik: number) => void;
  onNavigateToCriticalStock: (filter: "habis" | "menipis") => void;
}

export function LogistikStokAlertBanner({
  logistikList,
  canManage,
  onQuickRestock,
  onNavigateToCriticalStock,
}: LogistikStokAlertBannerProps) {
  const [expanded, setExpanded] = useState(true);

  const habisItems = logistikList.filter((item) => item.stok_jumlah === 0);
  const menipisItems = logistikList.filter(
    (item) => item.stok_jumlah > 0 && item.stok_jumlah <= LOW_STOCK_THRESHOLD,
  );

  if (habisItems.length === 0 && menipisItems.length === 0) {
    return null;
  }

  const hasOutOfStock = habisItems.length > 0;

  return (
    <div
      role="alert"
      className={`rounded-2xl border p-4 shadow-sm transition-all duration-200 ${
        hasOutOfStock
          ? "border-[#B42318]/20 bg-[#FEF3F2] text-[#B42318]"
          : "border-[#E2C47A] bg-[#FFF4DE] text-[#8A5A00]"
      }`}
    >
      {/* Baris Header Alert */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3">
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border ${
              hasOutOfStock
                ? "border-[#B42318]/20 bg-white text-[#B42318]"
                : "border-[#E2C47A] bg-white text-[#8A6A1F]"
            }`}
          >
            {hasOutOfStock ? (
              <Siren className="w-4 h-4" />
            ) : (
              <AlertTriangle className="w-4 h-4" />
            )}
          </div>

          <div>
            <p className="text-sm font-bold leading-snug">
              Peringatan Ketersediaan Stok Logistik
            </p>
            <p
              className={`mt-0.5 text-xs ${
                hasOutOfStock ? "text-[#B42318]" : "text-[#8A6A1F]"
              }`}
            >
              {habisItems.length > 0 && (
                <span>
                  <strong>{habisItems.length} barang habis</strong> (0 stok)
                </span>
              )}
              {habisItems.length > 0 && menipisItems.length > 0 && " • "}
              {menipisItems.length > 0 && (
                <span>
                  <strong>{menipisItems.length} barang menipis</strong> (sisa
                  &le; {LOW_STOCK_THRESHOLD})
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Button
            type="button"
            variant={hasOutOfStock ? "danger" : "secondary"}
            size="xs"
            icon={<ArrowRight className="w-3.5 h-3.5" />}
            onClick={() =>
              onNavigateToCriticalStock(
                habisItems.length > 0 ? "habis" : "menipis",
              )
            }
          >
            Lihat di Tabel Stok
          </Button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-2 text-xs font-semibold transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4A3D]/10 ${
              hasOutOfStock
                ? "border-[#B42318]/20 bg-white text-[#B42318] hover:bg-[#FEF3F2]"
                : "border-[#E2C47A] bg-white text-[#8A6A1F] hover:bg-[#FFF4DE]"
            }`}
          >
            {expanded ? (
              <>
                Sembunyikan <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                Rincian ({habisItems.length + menipisItems.length}){" "}
                <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Daftar Chip Barang Kritis */}
      {expanded && (
        <div className="mt-3 flex flex-wrap gap-2 border-t border-[#13201C]/10 pt-3">
          {habisItems.map((item) => (
            <div
              key={`habis-${item.id_logistik}`}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#B42318]/20 bg-white px-3 py-1.5 text-xs shadow-sm"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#B42318]" />
              <span className="font-semibold text-[#13201C]">
                {item.nama_barang}
              </span>
              <span className="rounded-full bg-[#FEF3F2] px-2 py-0.5 text-[10px] font-bold text-[#B42318]">
                HABIS (0 {item.satuan})
              </span>
              {canManage && (
                <button
                  type="button"
                  onClick={() => onQuickRestock(item.id_logistik)}
                  className="ml-1 inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold text-[#1F4A3D] hover:bg-[#EAF1EE]"
                >
                  <PackagePlus className="w-3 h-3" />
                  Restok
                </button>
              )}
            </div>
          ))}

          {menipisItems.map((item) => (
            <div
              key={`menipis-${item.id_logistik}`}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#E2C47A] bg-white px-3 py-1.5 text-xs shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#C9A24A]" />
              <span className="font-semibold text-[#13201C]">
                {item.nama_barang}
              </span>
              <span className="rounded-full bg-[#FFF4DE] px-2 py-0.5 text-[10px] font-bold text-[#8A6A1F]">
                Sisa {item.stok_jumlah} {item.satuan}
              </span>
              {canManage && (
                <button
                  type="button"
                  onClick={() => onQuickRestock(item.id_logistik)}
                  className="ml-1 inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold text-[#1F4A3D] hover:bg-[#EAF1EE]"
                >
                  <PackagePlus className="w-3 h-3" />
                  Restok
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
