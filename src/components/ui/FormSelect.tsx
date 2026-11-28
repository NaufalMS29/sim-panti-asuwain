"use client";

import type React from "react";

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export function FormSelect({
  label,
  error,
  required,
  className = "",
  children,
  ...props
}: FormSelectProps) {
  return (
    <div>
      {label && (
        <label className="block text-xs font-semibold text-[#13201C] mb-1">
          {label} {required && <span className="text-[#B42318]">*</span>}
        </label>
      )}
      <select
        required={required}
        className={`w-full px-3 py-2 border border-[#E2E8E5] rounded-xl text-sm text-[#13201C] bg-white focus:outline-none focus:border-[#1F4A3D] focus:ring-2 focus:ring-[#1F4A3D]/10 ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-[11px] text-[#B42318] mt-1">{error}</p>}
    </div>
  );
}
