"use client";

import React, { useState, useTransition } from "react";
import { KategoriKonten } from "@prisma/client";
import { Save } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { FormInput } from "@/components/ui/FormInput";
import { FormTextarea } from "@/components/ui/FormTextarea";
import { FormFileInput } from "@/components/ui/FormFileInput";
import { AlertBanner } from "@/components/ui/AlertBanner";
import {
  createKegiatanAction,
  updateKegiatanAction,
} from "../actions/kegiatan.actions";
import type { CmsKegiatanDTO } from "../types/kegiatan.types";

interface KegiatanFormModalProps {
  open: boolean;
  kategori: KategoriKonten;
  editingItem: CmsKegiatanDTO | null;
  onClose: () => void;
}

export function KegiatanFormModal({
  open,
  kategori,
  editingItem,
  onClose,
}: KegiatanFormModalProps) {
  const isEdit = Boolean(editingItem);
  const isBerita = kategori === "berita";

  const [judul, setJudul] = useState(editingItem?.judul_kegiatan || "");
  const [tanggal, setTanggal] = useState(
    editingItem?.tanggal_pelaksanaan || new Date().toISOString().split("T")[0],
  );
  const [isi, setIsi] = useState(editingItem?.isi_berita || "");
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    const formData = new FormData();
    formData.append("kategori", kategori);
    formData.append("judul_kegiatan", judul);
    formData.append("tanggal_pelaksanaan", tanggal);
    formData.append("isi_berita", isi);
    if (bannerFile) {
      formData.append("foto_banner", bannerFile);
    }

    startTransition(async () => {
      const res =
        isEdit && editingItem
          ? await updateKegiatanAction(editingItem.id_kegiatan, formData)
          : await createKegiatanAction(formData);

      if (!res.success) {
        setErrorMsg(res.message);
        return;
      }
      onClose();
    });
  }

  return (
    <Modal
      open={open}
      title={
        isEdit
          ? isBerita
            ? "Edit Berita & Artikel"
            : "Edit Jadwal Kegiatan"
          : isBerita
            ? "Tulis Berita / Artikel Baru"
            : "Tambah Jadwal Kegiatan Baru"
      }
      maxWidth="2xl"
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
          label={isBerita ? "Judul Berita / Artikel" : "Nama / Judul Kegiatan"}
          required
          maxLength={200}
          placeholder={
            isBerita
              ? "Contoh: Anak Asuh Panti Raih Juara Lomba Cerdas Cermat"
              : "Contoh: Bakti Sosial & Pemeriksaan Kesehatan Rutin"
          }
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
        />

        <FormInput
          label={
            isBerita ? "Tanggal Publikasi / Kejadian" : "Tanggal Pelaksanaan"
          }
          type="date"
          required
          value={tanggal}
          onChange={(e) => setTanggal(e.target.value)}
        />

        <FormTextarea
          label={
            isBerita ? "Isi Berita / Artikel" : "Deskripsi & Rangkaian Kegiatan"
          }
          required
          rows={6}
          value={isi}
          onChange={(e) => setIsi(e.target.value)}
        />

        <FormFileInput
          label={
            isEdit
              ? "Ganti Foto Banner (Kosongkan jika tetap)"
              : "Foto Banner / Dokumentasi"
          }
          accept="image/jpeg,image/png,image/webp"
          maxSizeMb={5}
          showImagePreview
          onChange={(e) => setBannerFile(e.target.files?.[0] ?? null)}
          hint="Format JPG, PNG, atau WebP maksimal 5 MB."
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
            {isEdit ? "Simpan Perubahan" : "Publikasikan"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
