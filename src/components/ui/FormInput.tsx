"use client";

import type React from "react";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function FormInput({
  label,
  hint,
  error,
  required,
  className = "",
  ...props
}: FormInputProps) {
  return (
    <div>
      {label && (
        <label className="block text-xs font-semibold text-[#13201C] mb-1">
          {label} {required && <span className="text-[#B42318]">*</span>}
        </label>
      )}
      <input
        required={required}
        className={`w-full px-3 py-2 border border-[#E2E8E5] rounded-xl text-sm text-[#13201C] bg-white placeholder:text-[#5A6B65]/70 focus:outline-none focus:border-[#1F4A3D] focus:ring-2 focus:ring-[#1F4A3D]/10 ${className}`}
        {...props}
      />
      {hint && !error && (
        <p className="text-[11px] text-[#5A6B65] mt-1">{hint}</p>
      )}
      {error && <p className="text-[11px] text-[#B42318] mt-1">{error}</p>}
    </div>
  );
}
