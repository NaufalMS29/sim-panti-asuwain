"use client";

import React, { useState, useTransition } from "react";
import { Save } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { FormInput } from "@/components/ui/FormInput";
import { FormFileInput } from "@/components/ui/FormFileInput";
import { AlertBanner } from "@/components/ui/AlertBanner";
import {
  createLegalitasAction,
  updateLegalitasAction,
} from "../actions/legalitas.actions";
import type { DokumenLegalitasDTO } from "../types/legalitas.types";

interface LegalitasFormModalProps {
  open: boolean;
  editingItem: DokumenLegalitasDTO | null;
  onClose: () => void;
}

export function LegalitasFormModal({
  open,
  editingItem,
  onClose,
}: LegalitasFormModalProps) {
  const isEdit = Boolean(editingItem);
  const [namaDokumen, setNamaDokumen] = useState(
    editingItem?.nama_dokumen || "",
  );
  const [nomorDokumen, setNomorDokumen] = useState(
    editingItem?.nomor_dokumen || "",
  );
  const [penerbit, setPenerbit] = useState(editingItem?.penerbit || "");
  const [tanggalTerbit, setTanggalTerbit] = useState(
    editingItem?.tanggal_terbit || "",
  );
  const [tanggalBerlaku, setTanggalBerlaku] = useState(
    editingItem?.tanggal_berlaku || "",
  );
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);

    const formData = new FormData();
    formData.append("nama_dokumen", namaDokumen);
    formData.append("nomor_dokumen", nomorDokumen);
    formData.append("penerbit", penerbit);
    formData.append("tanggal_terbit", tanggalTerbit);
    formData.append("tanggal_berlaku", tanggalBerlaku);
    if (selectedFile) {
      formData.append("file_dokumen", selectedFile);
    }

    startTransition(async () => {
      const res =
        isEdit && editingItem
          ? await updateLegalitasAction(editingItem.id_legalitas, formData)
          : await createLegalitasAction(formData);

      if (!res.success) {
        setErrorMessage(res.message);
        return;
      }

      onClose();
    });
  }

  return (
    <Modal
      open={open}
      title={isEdit ? "Edit Dokumen Legalitas" : "Arsipkan Dokumen Legalitas"}
      maxWidth="lg"
      closeOnBackdrop={!isPending}
      onClose={isPending ? () => {} : onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMessage && (
          <AlertBanner
            type="error"
            message={errorMessage}
            onClose={() => setErrorMessage(null)}
          />
        )}

        <FormInput
          label="Nama Dokumen Legalitas"
          required
          maxLength={100}
          placeholder="Contoh: SK Kemenkumham Yayasan / Izin Operasional Panti"
          value={namaDokumen}
          onChange={(e) => setNamaDokumen(e.target.value)}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormInput
            label="Nomor Dokumen / SK"
            required
            maxLength={100}
            placeholder="Contoh: AHU-0012345.AH.01.04"
            value={nomorDokumen}
            onChange={(e) => setNomorDokumen(e.target.value)}
          />

          <FormInput
            label="Instansi Penerbit"
            required
            maxLength={100}
            placeholder="Contoh: Kemenkumham RI / Dinas Sosial"
            value={penerbit}
            onChange={(e) => setPenerbit(e.target.value)}
          />

          <FormInput
            label="Tanggal Terbit"
            type="date"
            value={tanggalTerbit}
            onChange={(e) => setTanggalTerbit(e.target.value)}
            hint="Opsional"
          />

          <FormInput
            label="Berlaku Sampai"
            type="date"
            value={tanggalBerlaku}
            onChange={(e) => setTanggalBerlaku(e.target.value)}
            hint="Kosongkan jika berlaku seumur hidup / tetap"
          />
        </div>

        <FormFileInput
          label={
            isEdit
              ? "Ganti File Dokumen (Kosongkan jika tidak diubah)"
              : "Unggah Scan Dokumen (PDF / JPG / PNG)"
          }
          required={!isEdit}
          accept=".pdf,image/jpeg,image/png"
          maxSizeMb={8}
          showImagePreview
          onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
          hint="Maksimal 8 MB. Disimpan sebagai arsip internal pengurus."
        />

        <div className="flex flex-col-reverse justify-end gap-2 border-t border-[#E2E8E5] pt-3 sm:flex-row">
          <Button variant="secondary" disabled={isPending} onClick={onClose}>
            Batal
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={isPending}
            icon={<Save className="h-4 w-4" />}
          >
            {isEdit ? "Simpan Perubahan" : "Simpan Arsip"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
