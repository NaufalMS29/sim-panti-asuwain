import { CalendarCheck, HeartHandshake, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface LandingHeroSectionProps {
  namaPanti: string;
  alamat: string;
  kebutuhanCount: number;
  kegiatanCount: number;
  featuredImage?: string | null;
  featuredCaption?: string | null;
}

export function LandingHeroSection({
  namaPanti,
  alamat,
  kebutuhanCount,
  kegiatanCount,
  featuredImage,
  featuredCaption,
}: LandingHeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#0E1F1A] pt-12 text-white lg:pt-16"
    >
      {/* Radial Hijau Hutan Tua */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-64 -right-56 h-[760px] w-[760px] rounded-full bg-[radial-gradient(closest-side,rgba(43,94,78,0.7),rgba(14,31,26,0))]"
      />

      <div className="relative z-10 mx-auto max-w-[1180px] px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Kolom Kiri */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={0}>
              <p className="inline-flex items-center gap-3 text-sm font-medium text-[#E2C47A]">
                <i className="block h-[1.5px] w-9 bg-[#C9A24A]" />
                <span>Lembaga Kesejahteraan Sosial Anak</span>
              </p>
            </ScrollReveal>

            <ScrollReveal delay={90}>
              <h1 className="font-editorial mt-5 text-[44px] leading-[0.98] font-semibold tracking-[-0.015em] text-white sm:text-[64px] lg:text-[74px]">
                Rumah, sekolah, dan masa depan untuk{" "}
                <span className="italic text-[#E2C47A]">{namaPanti}.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={180}>
              <p className="mt-7 max-w-[52ch] text-base leading-relaxed text-[#B4C6BE] sm:text-lg">
                Kami mendampingi pendidikan, pengasuhan sehari-hari, dan
                kemandirian anak asuh dengan pencatatan yang terbuka serta
                jadwal kunjungan yang tertata.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={260}>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <a
                  href="#donasi"
                  className="btn-gold-shine inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full px-7 text-sm font-bold sm:text-base"
                >
                  <HeartHandshake className="h-4 w-4" />
                  Donasi sekarang
                </a>

                <a
                  href="#kunjungan"
                  className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full border border-white/35 px-7 text-sm font-bold text-white transition hover:border-[#C9A24A] hover:text-[#E2C47A] sm:text-base"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Jadwal Kunjungan
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={340}>
              <p className="mt-8 flex items-start gap-2.5 text-sm text-[#B4C6BE]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24A]" />
                <span>{alamat}</span>
              </p>
            </ScrollReveal>
          </div>

          {/* Kolom Kanan: Bingkai Melengkung */}
          <div className="lg:col-span-5">
            <ScrollReveal direction="left" delay={180}>
              <div className="relative mx-auto max-w-[420px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 right-4 bottom-4 -left-4 rounded-t-[200px] rounded-b-[16px] border border-[#C9A24A]/50"
                />

                <figure className="relative z-10 overflow-hidden rounded-t-[200px] rounded-b-[16px] bg-[#1F4A3D]">
                  {featuredImage ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={featuredImage}
                      alt={featuredCaption || namaPanti}
                      className="aspect-[4/5] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/5] w-full flex-col justify-between bg-[radial-gradient(circle_at_50%_30%,#2B5E4E,#1F4A3D_72%)] p-8 text-white">
                      <span className="text-xs font-bold tracking-widest text-[#E2C47A] uppercase">
                        Layanan Terbuka
                      </span>
                      <div className="my-auto space-y-3">
                        <p className="font-editorial text-3xl leading-snug font-semibold italic text-white">
                          &ldquo;Anak-anak ini tidak butuh dikasihani. Mereka
                          butuh kesempatan yang sama.&rdquo;
                        </p>
                        <p className="text-xs text-[#B4C6BE]">
                          Prinsip pengasuhan {namaPanti}
                        </p>
                      </div>
                      <span className="text-xs text-[#B4C6BE]">
                        Pengasuhan · Pendidikan · Silaturahmi
                      </span>
                    </div>
                  )}

                  <figcaption className="absolute right-5 bottom-5 left-5 z-20 rounded-xl border border-white/20 bg-[#0E1F1A]/55 px-4 py-3 text-xs text-white backdrop-blur-md">
                    <b className="font-editorial block text-lg leading-tight font-semibold text-white">
                      {featuredCaption || namaPanti}
                    </b>
                    <span className="text-[#B4C6BE]">
                      Transparan & terverifikasi pengurus
                    </span>
                  </figcaption>
                </figure>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Baris Ringkasan Bawah */}
        <ScrollReveal delay={300}>
          <div className="mt-20 grid grid-cols-2 border-t border-white/12 lg:grid-cols-4">
            <div className="py-8 pr-6 lg:border-r lg:border-white/12">
              <b className="font-editorial block text-5xl leading-none font-semibold text-[#E2C47A] sm:text-6xl">
                {kebutuhanCount}
              </b>
              <span className="mt-2.5 block text-sm text-[#B4C6BE]">
                Kebutuhan panti tercatat
              </span>
            </div>
            <div className="border-l border-white/12 py-8 pl-6 lg:border-r lg:border-l-0 lg:px-6">
              <b className="font-editorial block text-5xl leading-none font-semibold text-[#E2C47A] sm:text-6xl">
                {kegiatanCount}
              </b>
              <span className="mt-2.5 block text-sm text-[#B4C6BE]">
                Kegiatan & agenda panti
              </span>
            </div>
            <div className="border-t border-white/12 py-8 pr-6 lg:border-t-0 lg:border-r lg:px-6">
              <b className="font-editorial block text-5xl leading-none font-semibold text-[#E2C47A] sm:text-6xl">
                24 Jam
              </b>
              <span className="mt-2.5 block text-sm text-[#B4C6BE]">
                Konfirmasi & e-tiket kunjungan
              </span>
            </div>
            <div className="border-t border-l border-white/12 py-8 pl-6 lg:border-t-0 lg:border-l-0">
              <b className="font-editorial block text-5xl leading-none font-semibold text-[#E2C47A] sm:text-6xl">
                100%
              </b>
              <span className="mt-2.5 block text-sm text-[#B4C6BE]">
                Tercatat dalam sistem panti
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Pita Tenun Berjalan */}
      <div className="ikat-strip" role="presentation" />
    </section>
  );
}
