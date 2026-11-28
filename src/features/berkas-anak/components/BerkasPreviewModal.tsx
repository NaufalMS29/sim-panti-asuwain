"use client";

import { useEffect } from "react";
import { Download, ExternalLink, X } from "lucide-react";
import { Badge } from "@/components/ui";
import type { BerkasAnakItem } from "../types/berkas-anak.types";
import { formatEnumLabel } from "../utils/berkas-anak.utils";

interface BerkasPreviewModalProps {
  item: BerkasAnakItem | null;
  onClose: () => void;
}

export function BerkasPreviewModal({ item, onClose }: BerkasPreviewModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const downloadUrl = `${item.file_url}?download=1`;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1F1A]/75 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#E2E8E5] bg-[#F5F7F6] px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <Badge variant="blue" className="shrink-0">
              {formatEnumLabel(item.jenis_berkas)}
            </Badge>
            <h2 className="truncate text-sm font-bold text-[#13201C]">
              {item.nama_file}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={downloadUrl}
              download={item.nama_file}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8E5] bg-white px-3 py-2 text-xs font-semibold text-[#13201C] transition-all duration-200 hover:bg-[#F5F7F6] active:scale-[0.99]"
            >
              <Download className="w-3.5 h-3.5" />
              Unduh
            </a>

            <a
              href={item.file_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1F4A3D]/15 bg-[#EAF1EE] px-3 py-2 text-xs font-semibold text-[#1F4A3D] transition-all duration-200 hover:bg-[#DCE8E2] active:scale-[0.99]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Tab Baru
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup Pratinjau"
              className="rounded-full p-2 text-[#5A6B65] transition-colors hover:bg-[#E2E8E5] hover:text-[#13201C]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto bg-[#F5F7F6] p-4">
          {item.mime_type === "application/pdf" ? (
            <iframe
              src={item.file_url}
              title={item.nama_file}
              className="h-full w-full rounded-2xl border border-[#E2E8E5] bg-white"
            />
          ) : (
            <img
              src={item.file_url}
              alt={item.nama_file}
              className="max-h-full max-w-full rounded-2xl bg-white object-contain shadow-md"
            />
          )}
        </div>
      </div>
    </div>
  );
}
