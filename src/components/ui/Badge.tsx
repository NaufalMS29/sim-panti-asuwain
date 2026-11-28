import React from "react";

export type BadgeVariant =
  | "purple"
  | "blue"
  | "amber"
  | "emerald"
  | "red"
  | "slate";

interface BadgeProps {
  variant?: BadgeVariant;
  icon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  purple: "bg-[#FBF6E8] text-[#8A6A1F] border-[#E2C47A]",
  blue: "bg-[#EAF1EE] text-[#1F4A3D] border-[#1F4A3D]/15",
  amber: "bg-[#FFF4DE] text-[#8A5A00] border-[#E2C47A]",
  emerald: "bg-[#EAF1EE] text-[#1F7A4D] border-[#1F7A4D]/20",
  red: "bg-[#FEF3F2] text-[#B42318] border-[#B42318]/20",
  slate: "bg-[#F5F7F6] text-[#5A6B65] border-[#E2E8E5]",
};

export function Badge({
  variant = "slate",
  icon,
  className = "",
  children,
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${BADGE_CLASSES[variant]} ${className}`}
    >
      {icon}
      {children}
    </span>
  );
}
