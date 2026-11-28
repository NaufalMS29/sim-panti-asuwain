"use client";

import { useState } from "react";
import { Building2, HandHeart, Users } from "lucide-react";
import type {
  CmsKebutuhanDTO,
  CmsProfilPantiDTO,
  CmsStrukturDTO,
} from "../types/cms.types";
import { CmsProfilForm } from "./profil/CmsProfilForm";
import { StrukturTab } from "./struktur/StrukturTab";
import { KebutuhanTab } from "./kebutuhan/KebutuhanTab";

interface CmsPantiClientPageProps {
  profil: CmsProfilPantiDTO | null;
  struktur: CmsStrukturDTO[];
  kebutuhan: CmsKebutuhanDTO[];
}

export function CmsPantiClientPage({
  profil,
  struktur,
  kebutuhan,
}: CmsPantiClientPageProps) {
  const [activeTab, setActiveTab] = useState<
    "profil" | "struktur" | "kebutuhan"
  >("profil");

  const tabs = [
    { key: "profil" as const, label: "Profil & Rekening", icon: Building2 },
    {
      key: "struktur" as const,
      label: `Struktur Organisasi (${struktur.length})`,
      icon: Users,
    },
    {
      key: "kebutuhan" as const,
      label: `Kebutuhan Panti (${kebutuhan.length})`,
      icon: HandHeart,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-editorial text-3xl font-semibold text-[#13201C] sm:text-4xl">
          Profil & CMS Halaman Publik
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#5A6B65]">
          Kelola identitas panti, nomor rekening & QRIS donasi, struktur
          organisasi, serta daftar kebutuhan mendesak.
        </p>
      </div>

      {/* Switcher Tab */}
      <div
        role="group"
        aria-label="Bagian CMS panti"
        className="flex flex-wrap gap-2 rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6] p-1.5"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveTab(tab.key)}
              className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4A3D]/10 sm:text-sm ${
                isActive
                  ? "bg-[#1F4A3D] text-white shadow-sm"
                  : "text-[#5A6B65] hover:bg-white hover:text-[#13201C]"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === "profil" && <CmsProfilForm initialProfil={profil} />}
      {activeTab === "struktur" && <StrukturTab items={struktur} />}
      {activeTab === "kebutuhan" && <KebutuhanTab items={kebutuhan} />}
    </div>
  );
}
