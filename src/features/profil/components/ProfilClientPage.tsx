"use client";

import { useState } from "react";
import {
  UserCircle,
  Lock,
  Save,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui";
import type { UserProfilData } from "../types/profil.types";
import {
  changeOwnPasswordAction,
  updateOwnProfilAction,
} from "../actions/profil.actions";

interface ProfilClientPageProps {
  profil: UserProfilData;
}

function formatStatusLabel(val: string): string {
  if (val === "L") return "Laki-laki";
  if (val === "P") return "Perempuan";
  return val.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

export function ProfilClientPage({ profil }: ProfilClientPageProps) {
  const [savingProfil, setSavingProfil] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const [profilBanner, setProfilBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [passwordBanner, setPasswordBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);

  const [profilForm, setProfilForm] = useState({
    username: profil.username,
    email: profil.email || "",
    // Pengurus
    nama_pengurus: profil.pengurus?.nama_pengurus || "",
    no_telepon_pengurus: profil.pengurus?.no_telepon || "",
    alamat_pengurus: profil.pengurus?.alamat || "",
    // Donatur
    nama_donatur: profil.donatur?.nama_donatur || "",
    no_telepon_donatur: profil.donatur?.no_telepon || "",
    alamat_donatur: profil.donatur?.alamat || "",
    frekuensi_donasi: profil.donatur?.frekuensi_donasi || "",
  });

  const [passwordForm, setPasswordForm] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });

  const isDonatur =
    profil.role === "Donatur Tetap" || profil.role === "Donatur Tidak Tetap";

  const handleProfilSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfil(true);
    setProfilBanner(null);

    const res = await updateOwnProfilAction(profilForm);
    setSavingProfil(false);

    setProfilBanner({
      type: res.success ? "success" : "error",
      text: res.message,
    });
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPassword(true);
    setPasswordBanner(null);

    const res = await changeOwnPasswordAction(passwordForm);
    setSavingPassword(false);

    if (!res.success) {
      setPasswordBanner({ type: "error", text: res.message });
      return;
    }

    setPasswordForm({
      current_password: "",
      new_password: "",
      confirm_password: "",
    });
    setPasswordBanner({ type: "success", text: res.message });
  };

  const inputClass =
    "w-full rounded-xl border border-[#E2E8E5] bg-white px-3 py-2 text-sm text-[#13201C] placeholder:text-[#5A6B65]/70 focus:border-[#1F4A3D] focus:outline-none focus:ring-2 focus:ring-[#1F4A3D]/10";

  const readOnlyClass =
    "w-full cursor-not-allowed rounded-xl border border-[#E2E8E5] bg-[#F5F7F6] px-3 py-2 text-sm text-[#5A6B65]";

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="font-editorial text-3xl font-semibold text-[#13201C] sm:text-4xl">
          Profil Saya
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#5A6B65]">
          Kelola informasi akun pribadi, kontak pemulihan, dan keamanan kata
          sandi Anda.
        </p>
      </div>

      {/* Peringatan jika masih memakai password bawaan asuwain123 */}
      {profil.is_default_password && (
        <div className="flex items-start gap-3 rounded-2xl border border-[#E2C47A] bg-[#FFF4DE] p-4 text-[#8A5A00]">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#8A5A00]" />
          <div className="text-xs leading-relaxed">
            <p className="text-sm font-bold text-[#13201C]">
              Anda Masih Menggunakan Password Bawaan Sistem
            </p>
            <p className="mt-0.5">
              Demi keamanan akun, segera ganti password bawaan (
              <code className="font-mono font-semibold">asuwain123</code>)
              dengan kata sandi pribadi Anda pada kolom{" "}
              <strong>Keamanan & Ganti Password</strong> di bawah.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Kolom Kiri: Kartu Ringkasan Akun */}
        <div className="h-fit space-y-5 rounded-2xl border border-[#E2E8E5] bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#1F4A3D]/15 bg-[#EAF1EE] text-[#1F4A3D]">
              <UserCircle className="w-7 h-7" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-semibold text-[#13201C]">
                {profil.pengurus?.nama_pengurus ||
                  profil.anak_panti?.nama_anak ||
                  profil.donatur?.nama_donatur ||
                  profil.username}
              </p>
              <span className="mt-1 inline-flex items-center gap-1 rounded-full border border-[#1F4A3D]/15 bg-[#EAF1EE] px-2.5 py-0.5 text-xs font-semibold text-[#1F4A3D]">
                <ShieldCheck className="w-3 h-3" />
                {profil.role}
              </span>
            </div>
          </div>

          <div className="space-y-3 border-t border-[#E2E8E5] pt-4 text-xs">
            <div className="flex justify-between gap-2">
              <span className="text-[#5A6B65]">Username</span>
              <span className="font-mono font-semibold text-[#13201C]">
                {profil.username}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#5A6B65]">Email Terdaftar</span>
              <span className="max-w-[170px] truncate font-medium text-[#13201C]">
                {profil.email || "Belum diatur"}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#5A6B65]">Metode Login</span>
              <span className="font-medium text-[#13201C]">
                {[
                  profil.has_password ? "Password" : null,
                  profil.has_google ? "Google" : null,
                ]
                  .filter(Boolean)
                  .join(" + ")}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#5A6B65]">Terdaftar Sejak</span>
              <span className="font-medium text-[#13201C]">
                {profil.created_at}
              </span>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Form Biodata & Form Password */}
        <div className="space-y-6 lg:col-span-2">
          {/* Card 1: Informasi Akun & Biodata */}
          <div className="space-y-5 rounded-2xl border border-[#E2E8E5] bg-white p-6 shadow-sm">
            <div className="border-b border-[#E2E8E5] pb-3">
              <h2 className="font-editorial text-2xl font-semibold text-[#13201C]">
                Informasi Akun & Biodata
              </h2>
              <p className="mt-0.5 text-xs text-[#5A6B65]">
                Email digunakan untuk menerima kode OTP saat lupa password.
              </p>
            </div>

            {profilBanner && (
              <div
                className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-xs ${
                  profilBanner.type === "success"
                    ? "border-[#1F7A4D]/20 bg-[#EAF1EE] text-[#1F7A4D]"
                    : "border-[#B42318]/20 bg-[#FEF3F2] text-[#B42318]"
                }`}
              >
                {profilBanner.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{profilBanner.text}</span>
              </div>
            )}

            <form onSubmit={handleProfilSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                    Username Login
                  </label>
                  {profil.role === "Admin" ? (
                    <input
                      type="text"
                      required
                      value={profilForm.username}
                      onChange={(e) =>
                        setProfilForm({
                          ...profilForm,
                          username: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  ) : (
                    <input
                      type="text"
                      readOnly
                      value={profil.username}
                      className={readOnlyClass}
                    />
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                    Alamat Email (Opsional)
                  </label>
                  <input
                    type="email"
                    placeholder="nama@email.com"
                    value={profilForm.email}
                    onChange={(e) =>
                      setProfilForm({ ...profilForm, email: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Form Khusus Pengurus Panti */}
              {profil.role === "Pengurus Panti" && profil.pengurus && (
                <>
                  <div className="grid grid-cols-1 gap-4 border-t border-[#E2E8E5] pt-2 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                        Nama Lengkap Pengurus
                      </label>
                      <input
                        type="text"
                        required
                        value={profilForm.nama_pengurus}
                        onChange={(e) =>
                          setProfilForm({
                            ...profilForm,
                            nama_pengurus: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                        Jabatan (Ditetapkan Admin)
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={profil.pengurus.jabatan}
                        className={readOnlyClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                      Nomor Telepon / WhatsApp
                    </label>
                    <input
                      type="text"
                      required
                      value={profilForm.no_telepon_pengurus}
                      onChange={(e) =>
                        setProfilForm({
                          ...profilForm,
                          no_telepon_pengurus: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                      Alamat Lengkap
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={profilForm.alamat_pengurus}
                      onChange={(e) =>
                        setProfilForm({
                          ...profilForm,
                          alamat_pengurus: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                </>
              )}

              {/* Data Read-Only Khusus Anak Panti */}
              {profil.role === "Anak Panti" && profil.anak_panti && (
                <div className="space-y-4 border-t border-[#E2E8E5] pt-2">
                  <p className="text-xs text-[#5A6B65]">
                    Biodata kependudukan di bawah dikelola oleh pengurus panti.
                    Hubungi pengurus jika terdapat kesalahan penulisan.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={profil.anak_panti.nama_anak}
                        className={readOnlyClass}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                        NIK
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={profil.anak_panti.nik || "-"}
                        className={readOnlyClass}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                        Tempat, Tanggal Lahir
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={`${profil.anak_panti.tempat_lahir}, ${profil.anak_panti.tanggal_lahir}`}
                        className={readOnlyClass}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                        Jenis Kelamin & Status
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={`${formatStatusLabel(
                          profil.anak_panti.jenis_kelamin,
                        )} • ${formatStatusLabel(profil.anak_panti.status_anak)}`}
                        className={readOnlyClass}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Form Khusus Donatur */}
              {isDonatur && profil.donatur && (
                <>
                  <div className="grid grid-cols-1 gap-4 border-t border-[#E2E8E5] pt-2 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                        Nama Lengkap / Instansi Donatur
                      </label>
                      <input
                        type="text"
                        required
                        value={profilForm.nama_donatur}
                        onChange={(e) =>
                          setProfilForm({
                            ...profilForm,
                            nama_donatur: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                        Nomor Telepon / WhatsApp
                      </label>
                      <input
                        type="text"
                        placeholder="0812xxxxxxxx"
                        value={profilForm.no_telepon_donatur}
                        onChange={(e) =>
                          setProfilForm({
                            ...profilForm,
                            no_telepon_donatur: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                      Alamat Domisili
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Alamat lengkap Anda"
                      value={profilForm.alamat_donatur}
                      onChange={(e) =>
                        setProfilForm({
                          ...profilForm,
                          alamat_donatur: e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                </>
              )}

              <div className="flex justify-end pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  loading={savingProfil}
                  icon={<Save className="h-4 w-4" />}
                  className="text-xs font-semibold"
                >
                  Simpan Perubahan Profil
                </Button>
              </div>
            </form>
          </div>

          {/* Card 2: Keamanan & Ganti Password */}
          <div className="space-y-5 rounded-2xl border border-[#E2E8E5] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2.5 border-b border-[#E2E8E5] pb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E2C47A] bg-[#FFF4DE] text-[#8A6A1F]">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-[#13201C]">
                  Keamanan & Ganti Password
                </h2>
                <p className="text-xs text-[#5A6B65]">
                  {profil.has_password
                    ? "Gunakan kombinasi huruf dan angka minimal 6 karakter."
                    : "Akun Anda login via Google. Anda dapat menambahkan password cadangan di bawah ini."}
                </p>
              </div>
            </div>

            {passwordBanner && (
              <div
                className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-xs ${
                  passwordBanner.type === "success"
                    ? "border-[#1F7A4D]/20 bg-[#EAF1EE] text-[#1F7A4D]"
                    : "border-[#B42318]/20 bg-[#FEF3F2] text-[#B42318]"
                }`}
              >
                {passwordBanner.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{passwordBanner.text}</span>
              </div>
            )}

            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              {profil.has_password && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                    Password Saat Ini
                  </label>
                  <div className="relative">
                    <input
                      type={showCurrentPw ? "text" : "password"}
                      required
                      placeholder="Masukkan password saat ini"
                      value={passwordForm.current_password}
                      onChange={(e) =>
                        setPasswordForm({
                          ...passwordForm,
                          current_password: e.target.value,
                        })
                      }
                      className={`${inputClass} pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPw(!showCurrentPw)}
                      aria-label={
                        showCurrentPw
                          ? "Sembunyikan password saat ini"
                          : "Tampilkan password saat ini"
                      }
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[#5A6B65] transition-colors hover:bg-[#EAF1EE] hover:text-[#13201C]"
                    >
                      {showCurrentPw ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                    Password Baru
                  </label>
                  <div className="relative">
                    <input
                      type={showNewPw ? "text" : "password"}
                      required
                      minLength={6}
                      placeholder="Minimal 6 karakter"
                      value={passwordForm.new_password}
                      onChange={(e) =>
                        setPasswordForm({
                          ...passwordForm,
                          new_password: e.target.value,
                        })
                      }
                      className={`${inputClass} pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPw(!showNewPw)}
                      aria-label={
                        showNewPw
                          ? "Sembunyikan password baru"
                          : "Tampilkan password baru"
                      }
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[#5A6B65] transition-colors hover:bg-[#EAF1EE] hover:text-[#13201C]"
                    >
                      {showNewPw ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#13201C]">
                    Ulangi Password Baru
                  </label>
                  <input
                    type={showNewPw ? "text" : "password"}
                    required
                    minLength={6}
                    placeholder="Ketik ulang password baru"
                    value={passwordForm.confirm_password}
                    onChange={(e) =>
                      setPasswordForm({
                        ...passwordForm,
                        confirm_password: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  loading={savingPassword}
                  icon={<KeyRound className="h-4 w-4" />}
                  className="text-xs font-semibold"
                >
                  Perbarui Password
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
