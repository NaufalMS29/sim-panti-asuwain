"use client";

import React, { useState, useTransition } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormInput } from "@/components/ui/FormInput";
import { FormTextarea } from "@/components/ui/FormTextarea";
import { FormFileInput } from "@/components/ui/FormFileInput";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { saveCmsProfilAction } from "../../actions/profil.actions";
import type { CmsProfilPantiDTO } from "../../types/cms.types";

interface CmsProfilFormProps {
  initialProfil: CmsProfilPantiDTO | null;
}

export function CmsProfilForm({ initialProfil }: CmsProfilFormProps) {
  const [namaPanti, setNamaPanti] = useState(
    initialProfil?.nama_panti || "Panti Asuhan Asuwain Timor",
  );
  const [sejarah, setSejarah] = useState(initialProfil?.sejarah || "");
  const [visiMisi, setVisiMisi] = useState(initialProfil?.visi_misi || "");
  const [noRekeningBank, setNoRekeningBank] = useState(
    initialProfil?.no_rekening_bank || "",
  );
  const [alamat, setAlamat] = useState(initialProfil?.alamat || "");
  const [emailResmi, setEmailResmi] = useState(
    initialProfil?.email_resmi || "",
  );
  const [noWaResmi, setNoWaResmi] = useState(initialProfil?.no_wa_resmi || "");
  const [qrisFile, setQrisFile] = useState<File | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFeedback(null);

    const formData = new FormData();
    formData.append("nama_panti", namaPanti);
    formData.append("sejarah", sejarah);
    formData.append("visi_misi", visiMisi);
    formData.append("no_rekening_bank", noRekeningBank);
    formData.append("alamat", alamat);
    formData.append("email_resmi", emailResmi);
    formData.append("no_wa_resmi", noWaResmi);
    if (qrisFile) {
      formData.append("qr_code_qris", qrisFile);
    }

    startTransition(async () => {
      const res = await saveCmsProfilAction(formData);
      setFeedback({
        type: res.success ? "success" : "error",
        message: res.message,
      });
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-[#E2E8E5] bg-white p-6 shadow-sm"
    >
      {feedback && (
        <AlertBanner
          type={feedback.type}
          message={feedback.message}
          onClose={() => setFeedback(null)}
        />
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <FormInput
          label="Nama Lembaga / Panti Asuhan"
          required
          maxLength={100}
          value={namaPanti}
          onChange={(e) => setNamaPanti(e.target.value)}
        />

        <FormInput
          label="Nomor Rekening Resmi Donasi"
          required
          maxLength={50}
          placeholder="Contoh: BRI 0123-01-000123-50-1 a.n. Panti Asuhan Asuwain Timor"
          value={noRekeningBank}
          onChange={(e) => setNoRekeningBank(e.target.value)}
        />

        <FormInput
          label="Email Resmi Panti"
          type="email"
          required
          maxLength={100}
          placeholder="panti@asuwaintimor.my.id"
          value={emailResmi}
          onChange={(e) => setEmailResmi(e.target.value)}
        />

        <FormInput
          label="No. WhatsApp Resmi"
          type="tel"
          required
          maxLength={20}
          placeholder="081234567890"
          value={noWaResmi}
          onChange={(e) => setNoWaResmi(e.target.value)}
        />
      </div>

      <FormTextarea
        label="Alamat Lengkap Panti"
        required
        rows={2}
        value={alamat}
        onChange={(e) => setAlamat(e.target.value)}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <FormTextarea
          label="Sejarah Singkat Panti"
          required
          rows={5}
          value={sejarah}
          onChange={(e) => setSejarah(e.target.value)}
        />

        <FormTextarea
          label="Visi & Misi Lembaga"
          required
          rows={5}
          value={visiMisi}
          onChange={(e) => setVisiMisi(e.target.value)}
        />
      </div>

      <div className="grid items-start gap-4 rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6] p-4 sm:grid-cols-2">
        <FormFileInput
          label="Gambar QR Code QRIS Donasi"
          accept="image/jpeg,image/png,image/webp"
          maxSizeMb={4}
          showImagePreview
          onChange={(e) => setQrisFile(e.target.files?.[0] ?? null)}
          hint="Format JPG/PNG/WebP maksimal 4 MB. Kosongkan jika tidak mengganti QRIS."
        />

        <div>
          <span className="mb-1.5 block text-xs font-semibold text-[#13201C]">
            QRIS Aktif Saat Ini
          </span>
          {initialProfil?.qr_code_qris ? (
            <div className="inline-block rounded-2xl border border-[#E2E8E5] bg-white p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={initialProfil.qr_code_qris}
                alt="QR Code QRIS Panti"
                className="h-36 w-36 object-contain"
              />
            </div>
          ) : (
            <p className="text-xs text-[#5A6B65]">
              Belum ada gambar QRIS yang diunggah.
            </p>
          )}
        </div>
      </div>

      <div className="flex justify-end border-t border-[#E2E8E5] pt-4">
        <Button
          type="submit"
          variant="primary"
          size="md"
          loading={isPending}
          icon={<Save className="h-4 w-4" />}
        >
          Simpan Profil Panti
        </Button>
      </div>
    </form>
  );
}
