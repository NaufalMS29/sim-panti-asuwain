"use client";

import { useTransition } from "react";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { deleteCmsStrukturAction } from "../../actions/struktur.actions";
import type { CmsStrukturDTO } from "../../types/cms.types";

interface StrukturDeleteModalProps {
  item: CmsStrukturDTO | null;
  onClose: () => void;
  onResult: (feedback: { type: "success" | "error"; message: string }) => void;
}

export function StrukturDeleteModal({
  item,
  onClose,
  onResult,
}: StrukturDeleteModalProps) {
  const [isDeleting, startDelete] = useTransition();

  function handleConfirm() {
    if (!item) return;
    startDelete(async () => {
      const res = await deleteCmsStrukturAction(item.id_struktur);
      onClose();
      onResult({
        type: res.success ? "success" : "error",
        message: res.message,
      });
    });
  }

  return (
    <ConfirmModal
      open={Boolean(item)}
      title="Hapus Struktur Pengurus"
      description={
        <>
          Hapus <strong>{item?.nama_pengurus}</strong> dari daftar struktur
          organisasi publik?
        </>
      }
      loading={isDeleting}
      onConfirm={handleConfirm}
      onClose={onClose}
    />
  );
}
