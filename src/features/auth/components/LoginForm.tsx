"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Lock, Mail, Loader2, Eye, EyeOff } from "lucide-react";
import { loginWithCredentialsAction } from "../actions/auth.actions";
import { GoogleSignInButton } from "./GoogleSignInButton";

interface LoginFormProps {
  oauthError?: string;
}

export function LoginForm({ oauthError }: LoginFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isJustVerified = searchParams.get("verified") === "1";
  const isJustReset = searchParams.get("reset") === "1";

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    oauthError === "AccessDenied"
      ? "Email Google tersebut terdaftar sebagai akun internal panti. Gunakan Username & Password."
      : null,
  );

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const res = await loginWithCredentialsAction(identifier, password);
    setLoading(false);

    if (!res.success) {
      setErrorMsg(res.message);
      return;
    }

    router.push(res.redirectUrl || "/dashboard/donatur");
    router.refresh();
  };

  return (
    <div className="w-full space-y-6">
      <div className="space-y-2">
        <span className="block h-[2px] w-12 bg-[#C9A24A]" />
        <p className="text-[11px] font-bold tracking-widest text-[#8A6A1F] uppercase">
          Akses Portal
        </p>
        <h1 className="font-editorial text-3xl leading-tight font-semibold text-[#13201C] sm:text-4xl">
          Masuk ke Sistem
        </h1>
        <p className="text-sm text-[#5A6B65]">
          Silakan masuk menggunakan akun Donatur atau Pengurus Panti Anda.
        </p>
      </div>

      {isJustVerified && !errorMsg && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-[#1F7A4D]">
          Verifikasi OTP berhasil! Silakan masuk menggunakan email dan password
          Anda.
        </div>
      )}

      {isJustReset && !errorMsg && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-[#1F7A4D]">
          Password berhasil diperbarui! Silakan masuk menggunakan password baru
          Anda.
        </div>
      )}

      {errorMsg && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs text-[#B42318]">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleCredentialsSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#13201C]">
            Username atau Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="nama@gmail.com"
              className="w-full rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6]/70 py-2.5 pr-3.5 pl-10 text-sm !text-[#13201C] transition placeholder:text-[#5A6B65]/70 focus:border-[#1F4A3D] focus:bg-white focus:ring-4 focus:ring-[#1F4A3D]/10 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="block text-xs font-bold text-[#13201C]">
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-bold text-[#1F4A3D] transition hover:text-[#8A6A1F] hover:underline"
            >
              Lupa password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6]/70 py-2.5 pr-10 pl-10 text-sm !text-[#13201C] transition placeholder:text-[#5A6B65]/70 focus:border-[#1F4A3D] focus:bg-white focus:ring-4 focus:ring-[#1F4A3D]/10 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword ? "Sembunyikan password" : "Lihat password"
              }
              className="absolute inset-y-0 right-0 z-10 flex cursor-pointer items-center pr-3.5 text-[#5A6B65] transition hover:text-[#13201C]"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1F4A3D] px-6 text-sm font-bold text-white transition-all duration-200 hover:bg-[#2B5E4E] active:scale-[0.99] disabled:opacity-60"
        >
          {loading && (
            <Loader2 className="h-4 w-4 animate-spin text-[#E2C47A]" />
          )}
          Masuk
        </button>
      </form>

      <div className="relative flex items-center py-1">
        <div className="grow border-t border-[#E2E8E5]" />
        <span className="mx-3 shrink-0 text-xs text-[#5A6B65]">
          atau khusus Donatur
        </span>
        <div className="grow border-t border-[#E2E8E5]" />
      </div>

      <GoogleSignInButton />

      <p className="text-center text-xs text-[#5A6B65]">
        Belum memiliki akun donatur?{" "}
        <Link
          href="/register"
          className="font-bold text-[#1F4A3D] transition hover:text-[#8A6A1F] hover:underline"
        >
          Daftar sebagai Donatur
        </Link>
      </p>
    </div>
  );
}
