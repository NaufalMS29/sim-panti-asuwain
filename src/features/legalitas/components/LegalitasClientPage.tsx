"use client";

import { useMemo, useState, useTransition } from "react";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { deleteLegalitasAction } from "../actions/legalitas.actions";
import type { DokumenLegalitasDTO } from "../types/legalitas.types";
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
          <h1 className="font-editorial text-3xl font-semibold text-[#13201C] sm:text-4xl">
            Arsip Dokumen Legalitas
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#5A6B65]">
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
      <div className="rounded-2xl border border-[#E2E8E5] bg-white p-4 shadow-sm">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Cari dokumen legalitas"
            placeholder="Cari nama dokumen, nomor SK, atau penerbit..."
            className="w-full rounded-full border border-[#E2E8E5] bg-[#F5F7F6] py-2.5 pl-9 pr-4 text-sm text-[#13201C] placeholder:text-[#5A6B65] focus:border-[#1F4A3D]/40 focus:outline-none focus:ring-4 focus:ring-[#1F4A3D]/10"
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
