"use client";

import { useEffect } from "react";
import type React from "react";
import { X } from "lucide-react";

type ModalMaxWidth = "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl";

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  maxWidth?: ModalMaxWidth;
  closeOnBackdrop?: boolean;
  headerActions?: React.ReactNode;
  children: React.ReactNode;
}

const MAX_WIDTH_CLASSES: Record<ModalMaxWidth, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
};

export function Modal({
  open,
  title,
  onClose,
  maxWidth = "md",
  closeOnBackdrop = true,
  headerActions,
  children,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={closeOnBackdrop ? onClose : undefined}
      className="fixed inset-0 z-50 bg-[#0E1F1A]/60 backdrop-blur-2xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`bg-white rounded-3xl border border-[#E2E8E5] w-full ${MAX_WIDTH_CLASSES[maxWidth]} p-6 space-y-4 shadow-xl max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#E2E8E5] pb-3">
          <h2 className="font-editorial text-xl font-semibold text-[#13201C] truncate">
            {title}
          </h2>
          <div className="flex items-center gap-2 shrink-0">
            {headerActions}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup dialog"
              className="p-1.5 rounded-full text-[#5A6B65] hover:text-[#13201C] hover:bg-[#F5F7F6] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
}
