"use client";

import { ExternalLink } from "lucide-react";
import { Modal } from "@/components/ui";
import { isPdfFile } from "../utils/keuangan.utils";

interface KeuanganNotaPreviewModalProps {
  preview: { title: string; path: string } | null;
  onClose: () => void;
}

export function KeuanganNotaPreviewModal({
  preview,
  onClose,
}: KeuanganNotaPreviewModalProps) {
  return (
    <Modal
      open={Boolean(preview)}
      onClose={onClose}
      title={preview?.title ?? "Pratinjau Nota Kas"}
      maxWidth="3xl"
      headerActions={
        preview && (
          <a
            href={preview.path}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1F4A3D]/15 bg-[#EAF1EE] px-4 py-2 text-xs font-semibold text-[#1F4A3D] transition-all duration-200 hover:bg-[#DCE8E2]"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Tab Baru
          </a>
        )
      }
    >
      {preview && (
        <div className="flex min-h-96 items-center justify-center overflow-auto rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6] p-4">
          {isPdfFile(preview.path) ? (
            <iframe
              src={preview.path}
              title={preview.title}
              className="h-[65vh] w-full rounded-2xl border border-[#E2E8E5] bg-white"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={preview.path}
              alt={preview.title}
              className="max-h-[65vh] max-w-full rounded-2xl bg-white object-contain shadow-md"
            />
          )}
        </div>
      )}
    </Modal>
  );
}
