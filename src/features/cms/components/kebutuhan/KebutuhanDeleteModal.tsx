"use client";

import { useTransition } from "react";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { deleteCmsKebutuhanAction } from "../../actions/kebutuhan.actions";
import type { CmsKebutuhanDTO } from "../../types/cms.types";

interface KebutuhanDeleteModalProps {
  item: CmsKebutuhanDTO | null;
  onClose: () => void;
  onResult: (feedback: { type: "success" | "error"; message: string }) => void;
}

export function KebutuhanDeleteModal({
  item,
  onClose,
  onResult,
}: KebutuhanDeleteModalProps) {
  const [isDeleting, startDelete] = useTransition();

  function handleConfirm() {
    if (!item) return;
    startDelete(async () => {
      const res = await deleteCmsKebutuhanAction(item.id_kebutuhan);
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
      title="Hapus Kebutuhan Panti"
      description={
        <>
          Apakah Anda yakin ingin menghapus item{" "}
          <strong>{item?.nama_kebutuhan}</strong>?
        </>
      }
      loading={isDeleting}
      onConfirm={handleConfirm}
      onClose={onClose}
    />
  );
}
