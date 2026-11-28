import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface LandingTentangSectionProps {
  namaPanti: string;
  sejarah: string;
  visiMisi: string;
}

export function LandingTentangSection({
  namaPanti,
  sejarah,
  visiMisi,
}: LandingTentangSectionProps) {
  return (
    <section
      id="tentang"
      className="w-full scroll-mt-20 border-b border-[#E2E8E5] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <ScrollReveal>
          <div className="grid gap-8 border-b border-[#E2E8E5] pb-10 md:grid-cols-2 md:items-end">
            <div>
              <span className="mb-5 block h-[2px] w-14 bg-[#C9A24A]" />
              <h2 className="font-editorial text-4xl leading-[1.05] font-semibold text-[#13201C] sm:text-5xl">
                Mengenal {namaPanti}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#5A6B65] sm:text-base">
              Landasan sejarah berdiri serta arah pembinaan anak asuh yang
              dijalankan oleh pengurus lembaga secara berkelanjutan.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-7 lg:grid-cols-2">
          <ScrollReveal delay={80}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#1F4A3D]/40 hover:bg-white sm:p-8">
              <div>
                <div className="flex items-center gap-3.5 border-b border-[#E2E8E5] pb-5">
                  <span className="font-editorial flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A24A] text-base font-semibold text-[#8A6A1F] transition-colors duration-300 group-hover:bg-[#1F4A3D] group-hover:text-white">
                    01
                  </span>
                  <h3 className="font-editorial text-2xl font-semibold text-[#13201C]">
                    Sejarah Singkat Lembaga
                  </h3>
                </div>
                <div className="mt-5 whitespace-pre-line text-sm leading-relaxed text-[#5A6B65] sm:text-[15px]">
                  {sejarah}
                </div>
              </div>
              <div className="mt-6 border-t border-[#E2E8E5]/80 pt-4 text-xs font-medium text-[#1F4A3D]">
                Profil resmi lembaga
              </div>
            </article>
          </ScrollReveal>

          <ScrollReveal delay={180}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#1F4A3D]/40 hover:bg-white sm:p-8">
              <div>
                <div className="flex items-center gap-3.5 border-b border-[#E2E8E5] pb-5">
                  <span className="font-editorial flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A24A] text-base font-semibold text-[#8A6A1F] transition-colors duration-300 group-hover:bg-[#1F4A3D] group-hover:text-white">
                    02
                  </span>
                  <h3 className="font-editorial text-2xl font-semibold text-[#13201C]">
                    Visi & Misi Pengasuhan
                  </h3>
                </div>
                <div className="mt-5 whitespace-pre-line text-sm leading-relaxed text-[#5A6B65] sm:text-[15px]">
                  {visiMisi}
                </div>
              </div>
              <div className="mt-6 border-t border-[#E2E8E5]/80 pt-4 text-xs font-medium text-[#8A6A1F]">
                Pendidikan, karakter & kemandirian anak asuh
              </div>
            </article>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
