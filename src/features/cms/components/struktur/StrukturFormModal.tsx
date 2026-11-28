"use client";

import React, { useState, useTransition } from "react";
import { Save } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { FormInput } from "@/components/ui/FormInput";
import { FormFileInput } from "@/components/ui/FormFileInput";
import { AlertBanner } from "@/components/ui/AlertBanner";
import {
  createCmsStrukturAction,
  updateCmsStrukturAction,
} from "../../actions/struktur.actions";
import type { CmsStrukturDTO } from "../../types/cms.types";

interface StrukturFormModalProps {
  open: boolean;
  editingItem: CmsStrukturDTO | null;
  defaultOrder: number;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

export function StrukturFormModal({
  open,
  editingItem,
  defaultOrder,
  onClose,
  onSuccess,
}: StrukturFormModalProps) {
  const isEdit = Boolean(editingItem);
  const [namaPengurus, setNamaPengurus] = useState(
    editingItem?.nama_pengurus || "",
  );
  const [jabatan, setJabatan] = useState(editingItem?.jabatan || "");
  const [urutan, setUrutan] = useState(editingItem?.urutan ?? defaultOrder);
  const [fotoFile, setFotoFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    const formData = new FormData();
    formData.append("nama_pengurus", namaPengurus);
    formData.append("jabatan", jabatan);
    formData.append("urutan", String(urutan));
    if (fotoFile) {
      formData.append("foto", fotoFile);
    }

    startTransition(async () => {
      const res =
        isEdit && editingItem
          ? await updateCmsStrukturAction(editingItem.id_struktur, formData)
          : await createCmsStrukturAction(formData);

      if (!res.success) {
        setErrorMsg(res.message);
        return;
      }

      onSuccess(res.message);
      onClose();
    });
  }

  return (
    <Modal
      open={open}
      title={isEdit ? "Edit Struktur Pengurus" : "Tambah Struktur Pengurus"}
      maxWidth="md"
      closeOnBackdrop={!isPending}
      onClose={isPending ? () => {} : onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMsg && (
          <AlertBanner
            type="error"
            message={errorMsg}
            onClose={() => setErrorMsg(null)}
          />
        )}

        <FormInput
          label="Nama Lengkap & Gelar"
          required
          maxLength={100}
          value={namaPengurus}
          onChange={(e) => setNamaPengurus(e.target.value)}
        />

        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2">
            <FormInput
              label="Jabatan"
              required
              maxLength={50}
              placeholder="Contoh: Ketua Yayasan"
              value={jabatan}
              onChange={(e) => setJabatan(e.target.value)}
            />
          </div>
          <FormInput
            label="Urutan Tampil"
            type="number"
            required
            min={1}
            max={999}
            value={urutan}
            onChange={(e) => setUrutan(Number(e.target.value))}
          />
        </div>

        <FormFileInput
          label={isEdit ? "Ganti Foto Profil (Opsional)" : "Foto Profil"}
          accept="image/jpeg,image/png,image/webp"
          maxSizeMb={4}
          showImagePreview
          onChange={(e) => setFotoFile(e.target.files?.[0] ?? null)}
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
            Simpan
          </Button>
        </div>
      </form>
    </Modal>
  );
}
