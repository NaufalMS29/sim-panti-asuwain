import { redirect } from "next/navigation";
import { JenisBerkas } from "@prisma/client";
import {
  CalendarDays,
  Newspaper,
  UserCircle,
  IdCard,
  MapPin,
  Calendar,
  Heart,
} from "lucide-react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { RoleName } from "@/features/auth/types/auth.types";
import { getOwnBerkasByUserId } from "@/features/berkas-anak/services/berkas-anak.service";
import { BerkasSayaClientPage } from "@/features/berkas-anak/components/BerkasSayaClientPage";

export default async function AnakDashboardPage() {
  const session = await auth();
  const user = session?.user as
    | { id_user?: number; name?: string; role?: RoleName }
    | undefined;

  if (!user || user.role !== "Anak Panti") {
    redirect("/dashboard");
  }

  const idUser = user.id_user;
  if (!Number.isSafeInteger(idUser) || !idUser || idUser <= 0) {
    redirect("/login");
  }

  const [anakProfile, berkasData] = await Promise.all([
    prisma.anak_panti.findUnique({
      where: { id_user: idUser },
    }),
    getOwnBerkasByUserId(idUser),
  ]);

  const namaAnak = anakProfile?.nama_anak || user.name || "Anak Asuh";
  const tanggalLahirStr = anakProfile?.tanggal_lahir
    ? new Date(anakProfile.tanggal_lahir).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "-";

  const tanggalMasukStr = anakProfile?.tanggal_masuk
    ? new Date(anakProfile.tanggal_masuk).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "-";

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-5 rounded-3xl border border-white/10 bg-linear-to-br from-[#0E1F1A] to-[#1F4A3D] p-6 text-white shadow-sm md:flex-row md:items-center sm:p-8">
        <div className="space-y-1">
          <span className="inline-block rounded-full border border-[#E2C47A]/40 bg-[#C9A24A]/15 px-3 py-1 text-xs font-semibold text-[#E2C47A]">
            Portal Anak Asuh
          </span>
          <h1 className="font-editorial text-3xl font-semibold sm:text-4xl">
            Halo, {namaAnak}
          </h1>
          <p className="text-sm leading-relaxed text-white/75">
            Selamat datang di sistem informasi Panti Asuhan Asuwain Timor.
          </p>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/5 p-4 md:min-w-44 md:text-right">
          <p className="text-xs text-[#E2C47A]">Status di Panti</p>
          <p className="mt-1 text-base font-semibold capitalize">
            {anakProfile?.status_anak
              ? String(anakProfile.status_anak).replace(/_/g, " ")
              : "Aktif"}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-1 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-medium text-[#5A6B65]">
            <IdCard className="w-4 h-4 text-[#1F4A3D]" />
            <span>Nomor Induk Kependudukan</span>
          </div>
          <p className="pt-1 font-mono text-base font-semibold text-[#13201C]">
            {anakProfile?.nik || "-"}
          </p>
        </div>

        <div className="space-y-1 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-medium text-[#5A6B65]">
            <MapPin className="h-4 w-4 text-[#1F7A4D]" />
            <span>Tempat, Tanggal Lahir</span>
          </div>
          <p className="pt-1 text-sm font-semibold text-[#13201C]">
            {anakProfile
              ? `${anakProfile.tempat_lahir}, ${tanggalLahirStr}`
              : "-"}
          </p>
        </div>

        <div className="space-y-1 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-medium text-[#5A6B65]">
            <Calendar className="h-4 w-4 text-[#8A6A1F]" />
            <span>Tanggal Masuk Panti</span>
          </div>
          <p className="pt-1 text-sm font-semibold text-[#13201C]">
            {tanggalMasukStr}
          </p>
        </div>

        <div className="space-y-1 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-medium text-[#5A6B65]">
            <Heart className="h-4 w-4 text-[#C9A24A]" />
            <span>Jenis Kelamin</span>
          </div>
          <p className="pt-1 text-sm font-semibold text-[#13201C]">
            {String(anakProfile?.jenis_kelamin) === "L"
              ? "Laki-laki"
              : String(anakProfile?.jenis_kelamin) === "P"
                ? "Perempuan"
                : "-"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <article className="space-y-3 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#1F4A3D]/15 bg-[#EAF1EE] text-[#1F4A3D]">
            <CalendarDays className="w-5 h-5" />
          </div>
          <h2 className="font-editorial text-2xl font-semibold text-[#13201C]">
            Jadwal Kegiatan
          </h2>
          <p className="text-sm leading-relaxed text-[#5A6B65]">
            Lihat agenda pembinaan rohani, kegiatan belajar, dan jadwal piket
            harian di panti.
          </p>
        </article>

        <article className="space-y-3 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#1F7A4D]/20 bg-[#EAF1EE] text-[#1F7A4D]">
            <Newspaper className="w-5 h-5" />
          </div>
          <h2 className="font-editorial text-2xl font-semibold text-[#13201C]">
            Berita & Pengumuman
          </h2>
          <p className="text-sm leading-relaxed text-[#5A6B65]">
            Baca informasi terbaru seputar kegiatan sosial dan kunjungan tamu ke
            Panti Asuhan Asuwain Timor.
          </p>
        </article>

        <article className="space-y-3 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E2C47A] bg-[#FFF4DE] text-[#8A6A1F]">
            <UserCircle className="w-5 h-5" />
          </div>
          <h2 className="font-editorial text-2xl font-semibold text-[#13201C]">
            Profil & Keamanan
          </h2>
          <p className="text-sm leading-relaxed text-[#5A6B65]">
            Perbarui kata sandi akun portal Anda melalui menu Profil Saya di
            sebelah kiri.
          </p>
        </article>
      </div>

      <BerkasSayaClientPage
        data={berkasData}
        jenisBerkasOptions={Object.values(JenisBerkas)}
      />
    </div>
  );
}
