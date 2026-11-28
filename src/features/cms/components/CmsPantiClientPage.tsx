"use client";

import { useState } from "react";
import { Building2, HandHeart, Users } from "lucide-react";
import {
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
        <h1 className="text-2xl font-bold text-gray-900">
          Profil & CMS Halaman Publik
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Kelola identitas panti, nomor rekening & QRIS donasi, struktur
          organisasi, serta daftar kebutuhan mendesak.
        </p>
      </div>

      {/* Switcher Tab */}
      <div className="flex flex-wrap gap-2 rounded-xl border border-gray-200 bg-gray-100 p-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                isActive
                  ? "bg-blue-700 text-white shadow-2xs"
                  : "text-gray-600 hover:bg-white/70 hover:text-gray-900"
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
