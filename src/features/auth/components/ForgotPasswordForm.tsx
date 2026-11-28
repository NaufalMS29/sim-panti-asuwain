"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Mail,
  KeyRound,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  MailCheck,
  ArrowLeft,
} from "lucide-react";
import {
  requestForgotPasswordAction,
  resetPasswordAction,
} from "../actions/auth.actions";

export function ForgotPasswordForm() {
  const router = useRouter();
  const [step, setStep] = useState<"request" | "reset">("request");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const isPasswordMismatch =
    confirmNewPassword.length > 0 && newPassword !== confirmNewPassword;

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setInfoMsg(null);

    const res = await requestForgotPasswordAction(email);
    setLoading(false);

    if (!res.success) {
      setErrorMsg(res.message);
      return;
    }

    setStep("reset");
    setCooldown(60);
    setInfoMsg(res.message);
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isPasswordMismatch) {
      setErrorMsg("Konfirmasi password baru tidak cocok.");
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    const res = await resetPasswordAction({
      email,
      otp,
      new_password: newPassword,
      confirm_new_password: confirmNewPassword,
    });
    setLoading(false);

    if (!res.success) {
      setErrorMsg(res.message);
      return;
    }

    router.push("/login?reset=1");
  };

  const handleResendOtp = async () => {
    if (cooldown > 0) return;
    setLoading(true);
    setErrorMsg(null);
    setInfoMsg(null);

    const res = await requestForgotPasswordAction(email);
    setLoading(false);

    if (!res.success) {
      setErrorMsg(res.message);
      return;
    }

    setCooldown(60);
    setInfoMsg(res.message);
  };

  const inputBaseClass =
    "w-full rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6]/70 py-2.5 text-sm !text-[#13201C] transition placeholder:text-[#5A6B65]/70 focus:border-[#1F4A3D] focus:bg-white focus:ring-4 focus:ring-[#1F4A3D]/10 focus:outline-none";

  return (
    <div className="w-full max-w-md space-y-6 rounded-3xl border border-[#13201C]/8 bg-white p-8 shadow-[0_24px_64px_-28px_rgba(14,31,26,0.22)]">
      <div className="space-y-2 text-center">
        <span className="mx-auto block h-[2px] w-12 bg-[#C9A24A]" />
        <p className="text-[11px] font-bold tracking-widest text-[#8A6A1F] uppercase">
          Pemulihan Akun
        </p>
        <h1 className="font-editorial text-3xl font-semibold text-[#13201C]">
          {step === "request" ? "Lupa Password" : "Buat Password Baru"}
        </h1>
        <p className="text-sm text-[#5A6B65]">
          {step === "request"
            ? "Masukkan email akun Donatur Anda untuk menerima kode OTP pemulihan"
            : `Masukkan kode OTP dari ${email} dan sandi baru Anda`}
        </p>
      </div>

      {errorMsg && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-3 text-xs text-[#B42318]">
          {errorMsg}
        </div>
      )}

      {infoMsg && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-[#1F7A4D]">
          {infoMsg}
        </div>
      )}

      {step === "request" && (
        <form onSubmit={handleRequestSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#13201C]">
              Email Akun Donatur
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@gmail.com"
                className={`${inputBaseClass} pr-3.5 pl-10`}
              />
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
            Kirim Kode OTP Pemulihan
          </button>
        </form>
      )}

      {step === "reset" && (
        <form onSubmit={handleResetSubmit} className="space-y-4">
          <div className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6] p-3.5 text-center text-xs text-[#13201C]">
            <MailCheck className="h-5 w-5 text-[#8A6A1F]" />
            <span>
              Periksa Inbox atau folder Spam pada <strong>{email}</strong>{" "}
              (berlaku 5 menit).
            </span>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#13201C]">
              Kode OTP (6 Digit Angka)
            </label>
            <div className="relative">
              <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="123456"
                className={`${inputBaseClass} pr-3.5 pl-10 text-center font-mono text-base tracking-[0.4em]`}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#13201C]">
              Password Baru
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
              <input
                type={showNewPassword ? "text" : "password"}
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className={`${inputBaseClass} pr-10 pl-10`}
              />
              <button
                type="button"
                onClick={() => setShowNewPassword((prev) => !prev)}
                aria-label={
                  showNewPassword ? "Sembunyikan password" : "Lihat password"
                }
                className="absolute inset-y-0 right-0 z-10 flex cursor-pointer items-center pr-3.5 text-[#5A6B65] transition hover:text-[#13201C]"
              >
                {showNewPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#13201C]">
              Konfirmasi Password Baru
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
              <input
                type={showConfirmNewPassword ? "text" : "password"}
                required
                minLength={6}
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                placeholder="Ulangi password baru"
                className={`w-full rounded-2xl border bg-[#F5F7F6]/70 py-2.5 pr-10 pl-10 text-sm !text-[#13201C] transition placeholder:text-[#5A6B65]/70 focus:bg-white focus:ring-4 focus:outline-none ${
                  isPasswordMismatch
                    ? "border-red-400 focus:ring-red-500/20"
                    : "border-[#E2E8E5] focus:border-[#1F4A3D] focus:ring-[#1F4A3D]/10"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmNewPassword((prev) => !prev)}
                aria-label={
                  showConfirmNewPassword
                    ? "Sembunyikan konfirmasi password"
                    : "Lihat konfirmasi password"
                }
                className="absolute inset-y-0 right-0 z-10 flex cursor-pointer items-center pr-3.5 text-[#5A6B65] transition hover:text-[#13201C]"
              >
                {showConfirmNewPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {isPasswordMismatch && (
              <p className="mt-1 text-xs text-[#B42318]">
                Konfirmasi password baru belum sama.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || otp.length !== 6 || isPasswordMismatch}
            className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1F4A3D] px-6 text-sm font-bold text-white transition-all duration-200 hover:bg-[#2B5E4E] active:scale-[0.99] disabled:opacity-60"
          >
            {loading && (
              <Loader2 className="h-4 w-4 animate-spin text-[#E2C47A]" />
            )}
            Simpan Password Baru
          </button>

          <div className="flex items-center justify-between pt-1 text-xs">
            <button
              type="button"
              onClick={() => {
                setStep("request");
                setOtp("");
                setNewPassword("");
                setConfirmNewPassword("");
                setErrorMsg(null);
                setInfoMsg(null);
              }}
              className="cursor-pointer text-[#5A6B65] underline transition hover:text-[#13201C]"
            >
              Ganti email
            </button>

            <button
              type="button"
              disabled={loading || cooldown > 0}
              onClick={handleResendOtp}
              className="cursor-pointer font-bold text-[#1F4A3D] transition hover:text-[#8A6A1F] hover:underline disabled:text-[#5A6B65]/60"
            >
              {cooldown > 0
                ? `Kirim ulang (${cooldown}d)`
                : "Kirim ulang kode OTP"}
            </button>
          </div>
        </form>
      )}

      <div className="pt-1 text-center">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5A6B65] transition hover:text-[#1F4A3D]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#8A6A1F]" />
          Kembali ke halaman Login
        </Link>
      </div>
    </div>
  );
}
