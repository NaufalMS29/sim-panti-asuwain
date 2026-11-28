"use client";

import { useMemo, useState, useTransition } from "react";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { deleteLegalitasAction } from "../actions/legalitas.actions";
import { DokumenLegalitasDTO } from "../types/legalitas.types";
import { LegalitasTable } from "./LegalitasTable";
import { LegalitasFormModal } from "./LegalitasFormModal";

interface LegalitasClientPageProps {
  initialData: DokumenLegalitasDTO[];
}

export function LegalitasClientPage({ initialData }: LegalitasClientPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<DokumenLegalitasDTO | null>(
    null,
  );
  const [deletingItem, setDeletingItem] = useState<DokumenLegalitasDTO | null>(
    null,
  );
  const [banner, setBanner] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isDeleting, startDeleteTransition] = useTransition();

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return initialData;
    return initialData.filter(
      (item) =>
        item.nama_dokumen.toLowerCase().includes(q) ||
        item.nomor_dokumen.toLowerCase().includes(q) ||
        item.penerbit.toLowerCase().includes(q),
    );
  }, [initialData, searchQuery]);

  function openCreateModal() {
    setEditingItem(null);
    setIsFormOpen(true);
  }

  function openEditModal(item: DokumenLegalitasDTO) {
    setEditingItem(item);
    setIsFormOpen(true);
  }

  function handleConfirmDelete() {
    if (!deletingItem) return;
    setBanner(null);

    startDeleteTransition(async () => {
      const res = await deleteLegalitasAction(deletingItem.id_legalitas);
      setDeletingItem(null);
      setBanner({
        type: res.success ? "success" : "error",
        message: res.message,
      });
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Arsip Dokumen Legalitas
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Penyimpanan internal akta pendirian, SK Kemenkumham, NPWP, dan izin
            operasional panti.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          icon={<Plus className="h-4 w-4" />}
          onClick={openCreateModal}
        >
          Tambah Dokumen
        </Button>
      </div>

      {banner && (
        <AlertBanner
          type={banner.type}
          message={banner.message}
          onClose={() => setBanner(null)}
        />
      )}

      {/* Bar Pencarian */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-2xs">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama dokumen, nomor SK, atau penerbit..."
            className="w-full rounded-xl border border-gray-300 bg-white py-2 pr-3.5 pl-9 text-xs text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-600 focus:outline-none"
          />
        </div>
      </div>

      <LegalitasTable
        items={filteredItems}
        onEdit={openEditModal}
        onDelete={setDeletingItem}
      />

      <LegalitasFormModal
        key={editingItem ? `edit-${editingItem.id_legalitas}` : "create"}
        open={isFormOpen}
        editingItem={editingItem}
        onClose={() => {
          setIsFormOpen(false);
          setEditingItem(null);
        }}
      />

      <ConfirmModal
        open={Boolean(deletingItem)}
        title="Hapus Dokumen Legalitas"
        description={
          <>
            Apakah Anda yakin ingin menghapus arsip{" "}
            <strong>{deletingItem?.nama_dokumen}</strong>? File fisik yang
            tersimpan juga akan ikut dihapus.
          </>
        }
        loading={isDeleting}
        onConfirm={handleConfirmDelete}
        onClose={() => setDeletingItem(null)}
      />
    </div>
  );
}
