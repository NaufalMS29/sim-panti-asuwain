"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";
import type { CmsKebutuhanDTO } from "../../types/cms.types";
import { KebutuhanTable } from "./KebutuhanTable";
import { KebutuhanFormModal } from "./KebutuhanFormModal";
import { KebutuhanDeleteModal } from "./KebutuhanDeleteModal";

interface KebutuhanTabProps {
  items: CmsKebutuhanDTO[];
}

export function KebutuhanTab({ items }: KebutuhanTabProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CmsKebutuhanDTO | null>(null);
  const [deletingItem, setDeletingItem] = useState<CmsKebutuhanDTO | null>(
    null,
  );
  const [banner, setBanner] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs leading-relaxed text-[#5A6B65]">
          Daftar kebutuhan logistik atau dana yang ditampilkan sebagai informasi
          prioritas bagi calon donatur.
        </p>
        <Button
          variant="primary"
          size="sm"
          icon={<Plus className="h-4 w-4" />}
          onClick={() => {
            setEditingItem(null);
            setIsFormOpen(true);
          }}
        >
          Tambah Kebutuhan
        </Button>
      </div>

      {banner && (
        <AlertBanner
          type={banner.type}
          message={banner.message}
          onClose={() => setBanner(null)}
        />
      )}

      <KebutuhanTable
        items={items}
        onEdit={(item) => {
          setEditingItem(item);
          setIsFormOpen(true);
        }}
        onDelete={setDeletingItem}
      />

      <KebutuhanFormModal
        key={editingItem ? `edit-${editingItem.id_kebutuhan}` : "create"}
        open={isFormOpen}
        editingItem={editingItem}
        onSuccess={(message) => setBanner({ type: "success", message })}
        onClose={() => {
          setIsFormOpen(false);
          setEditingItem(null);
        }}
      />

      <KebutuhanDeleteModal
        item={deletingItem}
        onClose={() => setDeletingItem(null)}
        onResult={setBanner}
      />
    </div>
  );
}
