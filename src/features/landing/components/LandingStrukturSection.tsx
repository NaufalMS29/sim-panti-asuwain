import { UserCircle2 } from "lucide-react";
import { CmsStrukturDTO } from "@/features/cms/types/cms.types";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface LandingStrukturSectionProps {
  namaPanti: string;
  strukturList: CmsStrukturDTO[];
}

export function LandingStrukturSection({
  namaPanti,
  strukturList,
}: LandingStrukturSectionProps) {
  return (
    <section
      id="struktur"
      className="w-full scroll-mt-20 border-b border-stone-200 bg-[#FAF8F5] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-widest text-amber-700 uppercase">
                Kepengurusan Lembaga
              </span>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                Struktur Organisasi Pengurus
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-stone-500 sm:text-sm">
              Susunan pengurus yang bertanggung jawab dalam pengasuhan anak dan
              operasional {namaPanti}.
            </p>
          </div>
        </ScrollReveal>

        {strukturList.length === 0 ? (
          <ScrollReveal delay={100}>
            <div className="mt-8 rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center text-sm text-stone-500">
              Data struktur organisasi pengurus belum ditambahkan.
            </div>
          </ScrollReveal>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {strukturList.map((person, index) => (
              <ScrollReveal key={person.id_struktur} delay={index * 70}>
                <div className="group flex h-full flex-col items-center rounded-2xl border border-stone-200 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-teal-800/40 hover:shadow-sm">
                  {person.foto ? (
                    <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-stone-200 transition-colors group-hover:border-teal-800">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={person.foto}
                        alt={person.nama_pengurus}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-stone-100 text-stone-400 transition-colors group-hover:bg-teal-50 group-hover:text-teal-800">
                      <UserCircle2 className="h-14 w-14" />
                    </div>
                  )}

                  <h3 className="mt-4 text-sm font-bold text-stone-900">
                    {person.nama_pengurus}
                  </h3>
                  <span className="mt-1.5 inline-block rounded-lg bg-stone-100 px-3 py-1 text-xs font-semibold text-teal-900">
                    {person.jabatan}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
