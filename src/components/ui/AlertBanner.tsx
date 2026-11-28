"use client";

import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  X,
} from "lucide-react";

type AlertType = "success" | "error" | "warning" | "info";

interface AlertBannerProps {
  type: AlertType;
  message: string;
  onClose?: () => void;
}

const ALERT_STYLES: Record<
  AlertType,
  { container: string; icon: typeof CheckCircle2 }
> = {
  success: {
    container: "bg-[#EAF1EE] border-[#1F7A4D]/20 text-[#1F7A4D]",
    icon: CheckCircle2,
  },
  error: {
    container: "bg-[#FEF3F2] border-[#B42318]/20 text-[#B42318]",
    icon: AlertCircle,
  },
  warning: {
    container: "bg-[#FFF4DE] border-[#E2C47A] text-[#8A5A00]",
    icon: AlertTriangle,
  },
  info: {
    container: "bg-[#EAF1EE] border-[#1F4A3D]/15 text-[#1F4A3D]",
    icon: Info,
  },
};

export function AlertBanner({ type, message, onClose }: AlertBannerProps) {
  const { container, icon: Icon } = ALERT_STYLES[type];

  return (
    <div
      className={`p-4 rounded-2xl border text-xs flex items-start justify-between gap-3 ${container}`}
    >
      <div className="flex items-start gap-2.5">
        <Icon className="w-4 h-4 shrink-0 mt-0.5" />
        <span className="leading-relaxed">{message}</span>
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup notifikasi"
          className="opacity-70 hover:opacity-100 cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
