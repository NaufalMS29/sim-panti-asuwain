"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";
import type { CmsStrukturDTO } from "../../types/cms.types";
import { StrukturTable } from "./StrukturTable";
import { StrukturFormModal } from "./StrukturFormModal";
import { StrukturDeleteModal } from "./StrukturDeleteModal";

interface StrukturTabProps {
  items: CmsStrukturDTO[];
}

export function StrukturTab({ items }: StrukturTabProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CmsStrukturDTO | null>(null);
  const [deletingItem, setDeletingItem] = useState<CmsStrukturDTO | null>(null);
  const [banner, setBanner] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs leading-relaxed text-[#5A6B65]">
          Daftar pengurus yang ditampilkan pada halaman profil publik
          berdasarkan nomor urutan.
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
          Tambah Pengurus
        </Button>
      </div>

      {banner && (
        <AlertBanner
          type={banner.type}
          message={banner.message}
          onClose={() => setBanner(null)}
        />
      )}

      <StrukturTable
        items={items}
        onEdit={(item) => {
          setEditingItem(item);
          setIsFormOpen(true);
        }}
        onDelete={setDeletingItem}
      />

      <StrukturFormModal
        key={editingItem ? `edit-${editingItem.id_struktur}` : "create"}
        open={isFormOpen}
        editingItem={editingItem}
        defaultOrder={items.length + 1}
        onSuccess={(message) => setBanner({ type: "success", message })}
        onClose={() => {
          setIsFormOpen(false);
          setEditingItem(null);
        }}
      />

      <StrukturDeleteModal
        item={deletingItem}
        onClose={() => setDeletingItem(null)}
        onResult={setBanner}
      />
    </div>
  );
}
