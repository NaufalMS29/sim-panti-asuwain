import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type SummaryCardTone = "primary" | "success" | "gold";

interface DashboardSummaryCardProps {
  label: string;
  value: ReactNode;
  icon: LucideIcon;
  tone?: SummaryCardTone;
}

const TONE_CLASSES: Record<SummaryCardTone, string> = {
  primary: "bg-[#EAF1EE] text-[#1F4A3D] border-[#1F4A3D]/15",
  success: "bg-[#EAF1EE] text-[#1F7A4D] border-[#1F7A4D]/20",
  gold: "bg-[#FFF4DE] text-[#8A6A1F] border-[#E2C47A]",
};

export function DashboardSummaryCard({
  label,
  value,
  icon: Icon,
  tone = "primary",
}: DashboardSummaryCardProps) {
  return (
    <article className="flex items-center justify-between gap-4 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="min-w-0">
        <p className="text-xs font-medium text-[#5A6B65]">{label}</p>
        <p className="mt-1 font-editorial text-3xl font-semibold text-[#13201C]">
          {value}
        </p>
      </div>
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${TONE_CLASSES[tone]}`}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5" />
      </div>
    </article>
  );
}
