"use client";

import type React from "react";
import { Loader2 } from "lucide-react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "outline-amber"
  | "outline-blue"
  | "outline-red"
  | "outline-slate"
  | "ghost";

type ButtonSize = "xs" | "sm" | "md";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#1F4A3D] hover:bg-[#2B5E4E] text-white border border-transparent",
  secondary:
    "bg-white hover:bg-[#F5F7F6] text-[#13201C] border border-[#E2E8E5]",
  success: "bg-[#1F7A4D] hover:bg-[#17633D] text-white border border-transparent",
  danger: "bg-[#B42318] hover:bg-[#912018] text-white border border-transparent",
  "outline-amber":
    "bg-transparent hover:bg-[#FFF4DE] text-[#8A6A1F] border border-[#E2C47A]",
  "outline-blue":
    "bg-[#EAF1EE] hover:bg-[#DCE8E2] text-[#1F4A3D] border border-[#1F4A3D]/15",
  "outline-red":
    "bg-transparent hover:bg-[#FEF3F2] text-[#B42318] border border-[#B42318]/20",
  "outline-slate":
    "bg-transparent hover:bg-[#F5F7F6] text-[#5A6B65] border border-[#E2E8E5]",
  ghost: "bg-transparent hover:bg-[#F5F7F6] text-[#5A6B65] border border-transparent",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: "p-1.5 rounded-full text-xs",
  sm: "px-3.5 py-2 rounded-full text-xs font-semibold",
  md: "px-4 py-2.5 rounded-full text-sm font-medium",
};

export function Button({
  variant = "primary",
  size = "sm",
  loading = false,
  icon,
  disabled,
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.99] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin shrink-0" /> : icon}
      {children}
    </button>
  );
}
