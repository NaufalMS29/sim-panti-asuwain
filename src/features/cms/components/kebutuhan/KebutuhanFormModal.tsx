"use client";

import React, { useState, useTransition } from "react";
import { JenisDonasi, StatusKebutuhan } from "@prisma/client";
import { Save } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { FormInput } from "@/components/ui/FormInput";
import { FormSelect } from "@/components/ui/FormSelect";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { saveCmsKebutuhanAction } from "../../actions/kebutuhan.actions";
import type { CmsKebutuhanDTO } from "../../types/cms.types";
import { formatEnumLabel } from "../../utils/format";

interface KebutuhanFormModalProps {
  open: boolean;
  editingItem: CmsKebutuhanDTO | null;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

export function KebutuhanFormModal({
  open,
  editingItem,
  onClose,
  onSuccess,
}: KebutuhanFormModalProps) {
  const jenisOptions = Object.values(JenisDonasi);
  const statusOptions = Object.values(StatusKebutuhan);

  const [namaKebutuhan, setNamaKebutuhan] = useState(
    editingItem?.nama_kebutuhan || "",
  );
  const [jenisKebutuhan, setJenisKebutuhan] = useState<JenisDonasi>(
    editingItem?.jenis_kebutuhan ?? jenisOptions[0],
  );
  const [targetJumlah, setTargetJumlah] = useState(
    editingItem?.target_jumlah ?? 100,
  );
  const [jumlahTerkumpul, setJumlahTerkumpul] = useState(
    editingItem?.jumlah_terkumpul ?? 0,
  );
  const [satuan, setSatuan] = useState(editingItem?.satuan || "Paket");
  const [status, setStatus] = useState<StatusKebutuhan>(
    editingItem?.status ?? statusOptions[0],
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    startTransition(async () => {
      const res = await saveCmsKebutuhanAction(
        {
          nama_kebutuhan: namaKebutuhan,
          jenis_kebutuhan: jenisKebutuhan,
          target_jumlah: Number(targetJumlah),
          jumlah_terkumpul: Number(jumlahTerkumpul),
          satuan,
          status,
        },
        editingItem?.id_kebutuhan,
      );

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
      title={
        editingItem ? "Edit Kebutuhan Panti" : "Tambah Target Kebutuhan Panti"
      }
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
          label="Nama Kebutuhan"
          required
          maxLength={100}
          placeholder="Contoh: Beras Premium / Seragam Sekolah SD"
          value={namaKebutuhan}
          onChange={(e) => setNamaKebutuhan(e.target.value)}
        />

        <div className="grid grid-cols-2 gap-3">
          <FormSelect
            label="Jenis Donasi"
            value={jenisKebutuhan}
            onChange={(e) => setJenisKebutuhan(e.target.value as JenisDonasi)}
          >
            {jenisOptions.map((opt) => (
              <option key={opt} value={opt}>
                {formatEnumLabel(opt)}
              </option>
            ))}
          </FormSelect>

          <FormInput
            label="Satuan"
            required
            maxLength={30}
            placeholder="Kg / Paket / Rupiah"
            value={satuan}
            onChange={(e) => setSatuan(e.target.value)}
          />

          <FormInput
            label="Target Jumlah"
            type="number"
            required
            min={1}
            value={targetJumlah}
            onChange={(e) => setTargetJumlah(Number(e.target.value))}
          />

          <FormInput
            label="Jumlah Terkumpul"
            type="number"
            required
            min={0}
            value={jumlahTerkumpul}
            onChange={(e) => setJumlahTerkumpul(Number(e.target.value))}
          />
        </div>

        <FormSelect
          label="Status Kebutuhan"
          value={status}
          onChange={(e) => setStatus(e.target.value as StatusKebutuhan)}
        >
          {statusOptions.map((opt) => (
            <option key={opt} value={opt}>
              {formatEnumLabel(opt)}
            </option>
          ))}
        </FormSelect>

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
