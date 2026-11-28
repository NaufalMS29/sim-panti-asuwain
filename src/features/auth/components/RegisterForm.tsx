"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { KeyRound, Loader2, MailCheck, Eye, EyeOff, Lock } from "lucide-react";
import {
  registerDonaturAction,
  verifyRegisterOtpAction,
  resendRegisterOtpAction,
} from "../actions/auth.actions";
import { RegisterDonaturInput } from "../schemas/auth.schema";

export function RegisterForm() {
  const router = useRouter();
  const [step, setStep] = useState<"form" | "otp">("form");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const [form, setForm] = useState<RegisterDonaturInput>({
    nama_donatur: "",
    email: "",
    no_telepon: "",
    alamat: "",
    tipe_donatur: "tidak_tetap",
    frekuensi_donasi: "insidental",
    password: "",
    confirm_password: "",
  });

  const [otpCode, setOtpCode] = useState("");
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const isPasswordMismatch =
    form.confirm_password.length > 0 && form.password !== form.confirm_password;

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isPasswordMismatch) {
      setErrorMsg("Konfirmasi password tidak cocok dengan password.");
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setInfoMsg(null);

    const res = await registerDonaturAction(form);
    setLoading(false);

    if (!res.success) {
      setErrorMsg(res.message);
      return;
    }

    setStep("otp");
    setCooldown(60);
    setInfoMsg(res.message);
  };

  const handleVerifyOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const res = await verifyRegisterOtpAction(form.email, otpCode);
    setLoading(false);

    if (!res.success) {
      setErrorMsg(res.message);
      return;
    }

    router.push("/login?verified=1");
  };

  const handleResendOtp = async () => {
    if (cooldown > 0) return;
    setLoading(true);
    setErrorMsg(null);
    setInfoMsg(null);

    const res = await resendRegisterOtpAction(form.email);
    setLoading(false);

    if (!res.success) {
      setErrorMsg(res.message);
      return;
    }

    setCooldown(60);
    setInfoMsg(res.message);
  };

  const inputBaseClass =
    "w-full rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6]/70 px-3.5 py-2.5 text-sm !text-[#13201C] transition placeholder:text-[#5A6B65]/70 focus:border-[#1F4A3D] focus:bg-white focus:ring-4 focus:ring-[#1F4A3D]/10 focus:outline-none";

  return (
    <div className="w-full space-y-6">
      <div className="space-y-2">
        <span className="block h-[2px] w-12 bg-[#C9A24A]" />
        <p className="text-[11px] font-bold tracking-widest text-[#8A6A1F] uppercase">
          Keanggotaan Donatur
        </p>
        <h1 className="font-editorial text-3xl leading-tight font-semibold text-[#13201C] sm:text-4xl">
          {step === "form" ? "Registrasi Donatur" : "Verifikasi Email OTP"}
        </h1>
        <p className="text-sm text-[#5A6B65]">
          {step === "form"
            ? "Lengkapi data diri Anda untuk bergabung sebagai sahabat panti."
            : `Masukkan 6 digit kode yang dikirim ke ${form.email}`}
        </p>
      </div>

      {errorMsg && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs text-[#B42318]">
          {errorMsg}
        </div>
      )}

      {infoMsg && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-[#1F7A4D]">
          {infoMsg}
        </div>
      )}

      {step === "form" && (
        <form onSubmit={handleRegisterSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#13201C]">
              Nama Lengkap / Instansi
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Budi Santoso"
              value={form.nama_donatur}
              onChange={(e) =>
                setForm({ ...form, nama_donatur: e.target.value })
              }
              className={inputBaseClass}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#13201C]">
                Email Aktif (Penerima OTP)
              </label>
              <input
                type="email"
                required
                placeholder="nama@gmail.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputBaseClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#13201C]">
                No. Telepon / WhatsApp
              </label>
              <input
                type="text"
                required
                placeholder="081234567890"
                value={form.no_telepon}
                onChange={(e) =>
                  setForm({ ...form, no_telepon: e.target.value })
                }
                className={inputBaseClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#13201C]">
              Alamat Lengkap
            </label>
            <textarea
              rows={2}
              required
              placeholder="Masukkan alamat domisili lengkap"
              value={form.alamat}
              onChange={(e) => setForm({ ...form, alamat: e.target.value })}
              className={inputBaseClass}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#13201C]">
                Komitmen Donatur
              </label>
              <select
                value={form.tipe_donatur}
                onChange={(e) => {
                  const tipe = e.target.value as "tetap" | "tidak_tetap";
                  setForm({
                    ...form,
                    tipe_donatur: tipe,
                    frekuensi_donasi:
                      tipe === "tidak_tetap" ? "insidental" : "bulanan",
                  });
                }}
                className={inputBaseClass}
              >
                <option value="tidak_tetap" className="bg-white text-[#13201C]">
                  Donatur Tidak Tetap (Insidental)
                </option>
                <option value="tetap" className="bg-white text-[#13201C]">
                  Donatur Tetap (Rutin)
                </option>
              </select>
            </div>

            {form.tipe_donatur === "tetap" && (
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#13201C]">
                  Frekuensi Donasi Rutin
                </label>
                <select
                  value={form.frekuensi_donasi}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      frekuensi_donasi: e.target
                        .value as RegisterDonaturInput["frekuensi_donasi"],
                    })
                  }
                  className={inputBaseClass}
                >
                  <option value="bulanan" className="bg-white text-[#13201C]">
                    Setiap Bulan
                  </option>
                  <option value="3_bulanan" className="bg-white text-[#13201C]">
                    Setiap 3 Bulan
                  </option>
                  <option value="6_bulanan" className="bg-white text-[#13201C]">
                    Setiap 6 Bulan
                  </option>
                  <option value="tahunan" className="bg-white text-[#13201C]">
                    Setiap Tahun
                  </option>
                </select>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#13201C]">
                Password Akun
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  placeholder="Minimal 6 karakter"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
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

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#13201C]">
                Konfirmasi Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  minLength={6}
                  placeholder="Ulangi password"
                  value={form.confirm_password}
                  onChange={(e) =>
                    setForm({ ...form, confirm_password: e.target.value })
                  }
                  className={`w-full rounded-2xl border bg-[#F5F7F6]/70 py-2.5 pr-10 pl-10 text-sm !text-[#13201C] transition placeholder:text-[#5A6B65]/70 focus:bg-white focus:ring-4 focus:outline-none ${
                    isPasswordMismatch
                      ? "border-red-400 focus:ring-red-500/20"
                      : "border-[#E2E8E5] focus:border-[#1F4A3D] focus:ring-[#1F4A3D]/10"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword
                      ? "Sembunyikan konfirmasi password"
                      : "Lihat konfirmasi password"
                  }
                  className="absolute inset-y-0 right-0 z-10 flex cursor-pointer items-center pr-3.5 text-[#5A6B65] transition hover:text-[#13201C]"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {isPasswordMismatch && (
            <p className="text-xs text-[#B42318]">
              Konfirmasi password belum sama dengan password di atas.
            </p>
          )}

          <button
            type="submit"
            disabled={loading || isPasswordMismatch}
            className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1F4A3D] px-6 text-sm font-bold text-white transition-all duration-200 hover:bg-[#2B5E4E] active:scale-[0.99] disabled:opacity-60"
          >
            {loading && (
              <Loader2 className="h-4 w-4 animate-spin text-[#E2C47A]" />
            )}
            Daftar & Kirim Kode OTP
          </button>
        </form>
      )}

      {step === "otp" && (
        <form onSubmit={handleVerifyOtpSubmit} className="space-y-4">
          <div className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6] p-4 text-center text-xs text-[#13201C]">
            <MailCheck className="h-6 w-6 text-[#8A6A1F]" />
            <span>
              Periksa kotak masuk (Inbox) atau folder Spam pada email{" "}
              <strong>{form.email}</strong>.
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
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                placeholder="123456"
                className="w-full rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6]/70 py-2.5 pr-3.5 pl-10 text-center font-mono text-base tracking-[0.4em] !text-[#13201C] transition placeholder:text-[#5A6B65]/70 focus:border-[#1F4A3D] focus:bg-white focus:ring-4 focus:ring-[#1F4A3D]/10 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || otpCode.length !== 6}
            className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1F4A3D] px-6 text-sm font-bold text-white transition-all duration-200 hover:bg-[#2B5E4E] active:scale-[0.99] disabled:opacity-60"
          >
            {loading && (
              <Loader2 className="h-4 w-4 animate-spin text-[#E2C47A]" />
            )}
            Verifikasi & Aktifkan Akun
          </button>

          <div className="flex items-center justify-between pt-1 text-xs">
            <button
              type="button"
              onClick={() => {
                setStep("form");
                setOtpCode("");
                setErrorMsg(null);
                setInfoMsg(null);
              }}
              className="cursor-pointer text-[#5A6B65] underline transition hover:text-[#13201C]"
            >
              Ganti alamat email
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

      <p className="text-center text-xs text-[#5A6B65]">
        Sudah punya akun aktif?{" "}
        <Link
          href="/login"
          className="font-bold text-[#1F4A3D] transition hover:text-[#8A6A1F] hover:underline"
        >
          Masuk di sini
        </Link>
      </p>
    </div>
  );
}
