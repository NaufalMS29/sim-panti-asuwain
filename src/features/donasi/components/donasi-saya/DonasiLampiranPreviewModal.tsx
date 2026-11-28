"use client";

import { ExternalLink } from "lucide-react";
import { Modal } from "@/components/ui";
import { isPdfFile } from "../../utils/donasi.utils";

interface DonasiLampiranPreviewModalProps {
  preview: { title: string; path: string } | null;
  onClose: () => void;
}

export function DonasiLampiranPreviewModal({
  preview,
  onClose,
}: DonasiLampiranPreviewModalProps) {
  return (
    <Modal
      open={Boolean(preview)}
      onClose={onClose}
      title={preview?.title ?? "Pratinjau Lampiran"}
      maxWidth="4xl"
    >
      {preview && (
        <div className="space-y-3">
          <div className="flex justify-end">
            <a
              href={preview.path}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1F4A3D]/20 bg-[#EAF1EE] px-4 py-2 text-xs font-semibold text-[#1F4A3D] transition-all duration-200 hover:bg-[#DDE9E3]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Buka di Tab Baru
            </a>
          </div>

          <div className="flex min-h-[60vh] items-center justify-center overflow-auto rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6] p-4">
            {isPdfFile(preview.path) ? (
              <iframe
                src={preview.path}
                title={preview.title}
                className="h-[60vh] w-full rounded-2xl border border-[#E2E8E5] bg-white"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={preview.path}
                alt={preview.title}
                className="max-h-[60vh] max-w-full rounded-2xl bg-white object-contain shadow-md"
              />
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
