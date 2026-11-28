import { getCmsProfilPanti } from "@/features/cms/services/profil.service";
import { getAllCmsStruktur } from "@/features/cms/services/struktur.service";
import { getAllCmsKebutuhan } from "@/features/cms/services/kebutuhan.service";
import { getKegiatanByKategori } from "@/features/kegiatan/services/kegiatan.service";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { LandingHeroSection } from "@/features/landing/components/LandingHeroSection";
import { LandingTentangSection } from "@/features/landing/components/LandingTentangSection";
import { LandingStrukturSection } from "@/features/landing/components/LandingStrukturSection";
import { LandingKebutuhanSection } from "@/features/landing/components/LandingKebutuhanSection";
import { LandingKunjunganSection } from "@/features/landing/components/LandingKunjunganSection";
import { LandingBeritaSection } from "@/features/landing/components/LandingBeritaSection";
import { LandingKegiatanSection } from "@/features/landing/components/LandingKegiatanSection";
import { LandingDonasiSection } from "@/features/landing/components/LandingDonasiSection";

interface LandingPageProps {
  searchParams: Promise<{ tiket?: string }>;
}

export const dynamic = "force-dynamic";

function buildWhatsAppUrl(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "#donasi";
  const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}`;
}

export default async function LandingPage({ searchParams }: LandingPageProps) {
  const resolvedParams = await searchParams;
  const initialTicketCode =
    typeof resolvedParams?.tiket === "string" ? resolvedParams.tiket : "";

  const [profil, strukturList, kebutuhanList, kegiatanList, beritaList] =
    await Promise.all([
      getCmsProfilPanti(),
      getAllCmsStruktur(),
      getAllCmsKebutuhan(),
      getKegiatanByKategori("kegiatan"),
      getKegiatanByKategori("berita"),
    ]);

  const namaPanti = profil?.nama_panti || "Panti Asuhan Asuwain Timor";
  const sejarah =
    profil?.sejarah ||
    "Panti Asuhan Asuwain Timor hadir sebagai rumah pengasuhan, pendidikan, dan pembinaan karakter bagi anak-anak yatim, piatu, dan kurang mampu agar tumbuh mandiri serta berdaya guna bagi masyarakat.";
  const visiMisi =
    profil?.visi_misi ||
    "Mewujudkan generasi anak asuh yang berakhlak mulia, berpendidikan tinggi, sehat, dan mandiri melalui pengasuhan penuh kasih sayang serta tata kelola lembaga yang transparan.";
  const alamat =
    profil?.alamat || "Alamat lengkap panti dapat diperbarui melalui menu CMS.";
  const emailResmi = profil?.email_resmi || "panti@asuwaintimor.my.id";
  const noWaResmi = profil?.no_wa_resmi || "081234567890";
  const noRekeningBank = profil?.no_rekening_bank || "";
  const qrCodeQris = profil?.qr_code_qris || null;
  const waUrl = buildWhatsAppUrl(noWaResmi);

  const featuredKegiatan = kegiatanList.find((item) =>
    Boolean(item.foto_banner),
  );

  return (
    <div className="min-h-screen w-full bg-white text-[#13201C]">
      <PublicNavbar namaPanti={namaPanti} />

      <main className="w-full">
        <LandingHeroSection
          namaPanti={namaPanti}
          alamat={alamat}
          kebutuhanCount={kebutuhanList.length}
          kegiatanCount={kegiatanList.length}
          featuredImage={featuredKegiatan?.foto_banner ?? null}
          featuredCaption={featuredKegiatan?.judul_kegiatan ?? null}
        />

        {/* 1. Tentang Kami */}
        <LandingTentangSection
          namaPanti={namaPanti}
          sejarah={sejarah}
          visiMisi={visiMisi}
        />

        {/* 2. Struktur */}
        <LandingStrukturSection
          namaPanti={namaPanti}
          strukturList={strukturList}
        />

        {/* 3. Kebutuhan */}
        <LandingKebutuhanSection items={kebutuhanList} />

        {/* 4. Kunjungan */}
        <LandingKunjunganSection initialTicketCode={initialTicketCode} />

        {/* 5. Berita */}
        <LandingBeritaSection beritaList={beritaList} />

        {/* 6. Donasi */}
        <LandingDonasiSection
          namaPanti={namaPanti}
          noRekeningBank={noRekeningBank}
          qrCodeQris={qrCodeQris}
          waUrl={waUrl}
        />

        {/* 7. Kegiatan */}
        <LandingKegiatanSection kegiatanList={kegiatanList} />
      </main>

      <PublicFooter
        namaPanti={namaPanti}
        alamat={alamat}
        emailResmi={emailResmi}
        noWaResmi={noWaResmi}
        waUrl={waUrl}
      />
    </div>
  );
}
