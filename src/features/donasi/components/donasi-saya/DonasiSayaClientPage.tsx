"use client";

import { useState } from "react";
import {
  Banknote,
  HeartHandshake,
  Package,
  UserCheck,
} from "lucide-react";
import { AlertBanner, Badge } from "@/components/ui";
import type { DonaturFormInput } from "../../schemas/donasi.schema";
import type { DonaturPortalData } from "../../types/donasi.types";
import {
  submitDonasiBarangAction,
  submitDonasiUangAction,
  updateOwnDonaturProfileAction,
} from "../../actions/donasi.actions";
import { formatEnumLabel } from "../../utils/donasi.utils";
import { DonasiSayaStatsCards } from "./DonasiSayaStatsCards";
import { DonasiUangFormCard } from "./DonasiUangFormCard";
import { DonasiBarangFormCard } from "./DonasiBarangFormCard";
import { DonaturProfilFormCard } from "./DonaturProfilFormCard";
import { DonasiSayaTable } from "./DonasiSayaTable";
import { DonasiLampiranPreviewModal } from "./DonasiLampiranPreviewModal";

interface DonasiSayaClientPageProps {
  portalData: DonaturPortalData;
  tipeDonaturOptions: string[];
}

export function DonasiSayaClientPage({
  portalData,
  tipeDonaturOptions,
}: DonasiSayaClientPageProps) {
  const { profil, riwayat } = portalData;

  const [activeTab, setActiveTab] = useState<"uang" | "barang" | "profil">(
    "uang",
  );
  const [loading, setLoading] = useState(false);
  const [banner, setBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [previewReceipt, setPreviewReceipt] = useState<{
    title: string;
    path: string;
  } | null>(null);

  const handleSubmitUang = async (fd: FormData): Promise<boolean> => {
    setBanner(null);
    setLoading(true);
    const res = await submitDonasiUangAction(fd);
    setLoading(false);

    setBanner({
      type: res.success ? "success" : "error",
      text: res.message,
    });
    return res.success;
  };

  const handleSubmitBarang = async (fd: FormData): Promise<boolean> => {
    setBanner(null);
    setLoading(true);
    const res = await submitDonasiBarangAction(fd);
    setLoading(false);

    setBanner({
      type: res.success ? "success" : "error",
      text: res.message,
    });
    return res.success;
  };

  const handleSaveProfil = async (input: DonaturFormInput) => {
    setBanner(null);
    setLoading(true);
    const res = await updateOwnDonaturProfileAction(input);
    setLoading(false);

    setBanner({
      type: res.success ? "success" : "error",
      text: res.message,
    });
  };

  const pendingCount = riwayat.filter(
    (r) => r.status_verifikasi === "pending",
  ).length;

  return (
    <div className="max-w-6xl space-y-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-editorial text-3xl font-semibold text-[#13201C] sm:text-4xl">
            Portal Donasi Saya
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#5A6B65]">
            Salurkan bantuan dana maupun barang logistik untuk anak-anak Panti
            Asuhan Asuwain dan pantau status verifikasinya.
          </p>
        </div>

        <Badge variant="blue" className="w-fit px-3.5 py-2 text-xs">
          <HeartHandshake className="w-4 h-4 text-[#1F4A3D]" />
          {profil.nama_donatur} ({formatEnumLabel(profil.tipe_donatur)})
        </Badge>
      </div>

      <DonasiSayaStatsCards
        totalDonasiUang={profil.total_donasi_uang}
        totalTransaksi={profil.total_transaksi}
        pendingCount={pendingCount}
      />

      {banner && (
        <AlertBanner type={banner.type} message={banner.text} />
      )}

      <div className="overflow-hidden rounded-3xl border border-[#E2E8E5] bg-white shadow-sm">
        <div className="flex flex-wrap gap-2 border-b border-[#E2E8E5] bg-[#F5F7F6] p-3">
          <button
            type="button"
            onClick={() => setActiveTab("uang")}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold transition-all duration-200 cursor-pointer ${
              activeTab === "uang"
                ? "bg-[#1F4A3D] text-white"
                : "text-[#5A6B65] hover:bg-white hover:text-[#13201C]"
            }`}
          >
            <Banknote className="w-4 h-4" />
            Kirim Donasi Uang
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("barang")}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold transition-all duration-200 cursor-pointer ${
              activeTab === "barang"
                ? "bg-[#1F4A3D] text-white"
                : "text-[#5A6B65] hover:bg-white hover:text-[#13201C]"
            }`}
          >
            <Package className="w-4 h-4" />
            Kirim Donasi Barang
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("profil")}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold transition-all duration-200 cursor-pointer ${
              activeTab === "profil"
                ? "bg-[#1F4A3D] text-white"
                : "text-[#5A6B65] hover:bg-white hover:text-[#13201C]"
            }`}
          >
            <UserCheck className="w-4 h-4" />
            Identitas Donatur
          </button>
        </div>

        {activeTab === "uang" && (
          <DonasiUangFormCard
            key={`uang-${profil.nama_donatur}`}
            defaultNamaPengirim={profil.nama_donatur ?? ""}
            loading={loading}
            onValidationError={(text) => setBanner({ type: "error", text })}
            onSubmitUang={handleSubmitUang}
          />
        )}

        {activeTab === "barang" && (
          <DonasiBarangFormCard
            key={`barang-${profil.nama_donatur}`}
            defaultNamaPengirim={profil.nama_donatur ?? ""}
            loading={loading}
            onSubmitBarang={handleSubmitBarang}
          />
        )}

        {activeTab === "profil" && (
          <DonaturProfilFormCard
            key={profil.id_donatur}
            profil={profil}
            tipeDonaturOptions={tipeDonaturOptions}
            loading={loading}
            onSaveProfil={handleSaveProfil}
          />
        )}
      </div>

      <DonasiSayaTable riwayat={riwayat} onPreviewReceipt={setPreviewReceipt} />

      <DonasiLampiranPreviewModal
        preview={previewReceipt}
        onClose={() => setPreviewReceipt(null)}
      />
    </div>
  );
}
