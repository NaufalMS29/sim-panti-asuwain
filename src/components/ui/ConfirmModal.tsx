"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";
import { Modal } from "./Modal";
import { Button } from "./Button";

type ConfirmVariant = "danger" | "primary" | "success";

interface ConfirmModalProps {
  open: boolean;
  title: string;
  description: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: ConfirmVariant;
  loading?: boolean;
  onConfirm: () => void | Promise<void>;
  onClose: () => void;
}

const ICON_WRAPPER_CLASSES: Record<ConfirmVariant, string> = {
  danger: "bg-[#FEF3F2] text-[#B42318] border-[#B42318]/20",
  primary: "bg-[#EAF1EE] text-[#1F4A3D] border-[#1F4A3D]/15",
  success: "bg-[#EAF1EE] text-[#1F7A4D] border-[#1F7A4D]/20",
};

export function ConfirmModal({
  open,
  title,
  description,
  confirmLabel = "Ya, Hapus",
  cancelLabel = "Batal",
  variant = "danger",
  loading = false,
  onConfirm,
  onClose,
}: ConfirmModalProps) {
  return (
    <Modal
      open={open}
      title={title}
      maxWidth="sm"
      closeOnBackdrop={!loading}
      onClose={loading ? () => {} : onClose}
    >
      <div className="space-y-5">
        <div className="flex items-start gap-3.5">
          <div
            className={`p-2.5 rounded-xl border shrink-0 ${ICON_WRAPPER_CLASSES[variant]}`}
          >
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="text-sm text-[#5A6B65] leading-relaxed pt-0.5">
            {description}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E8E5]">
          <Button variant="secondary" disabled={loading} onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant={variant}
            loading={loading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
