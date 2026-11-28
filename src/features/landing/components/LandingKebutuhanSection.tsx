import { CheckCircle2, Clock, HeartHandshake } from "lucide-react";
import { CmsKebutuhanDTO } from "@/features/cms/types/cms.types";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface LandingKebutuhanSectionProps {
  items: CmsKebutuhanDTO[];
}

function formatEnumLabel(value: string): string {
  return value
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function LandingKebutuhanSection({
  items,
}: LandingKebutuhanSectionProps) {
  return (
    <section
      id="kebutuhan"
      className="w-full scroll-mt-20 border-b border-[#E2E8E5] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <ScrollReveal>
          <div className="grid gap-8 border-b border-[#E2E8E5] pb-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <span className="mb-5 block h-[2px] w-14 bg-[#C9A24A]" />
              <h2 className="font-editorial text-4xl leading-[1.05] font-semibold text-[#13201C] sm:text-5xl">
                Kebutuhan Mendesak Panti
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5A6B65] sm:text-base">
                Daftar kebutuhan operasional, pendidikan, dan logistik anak asuh
                yang diperbarui secara berkala oleh pengurus.
              </p>
            </div>

            <div className="md:col-span-4 md:flex md:justify-end">
              <a
                href="#donasi"
                className="btn-gold-shine group inline-flex h-[48px] items-center justify-center gap-2 rounded-full px-6 text-sm font-bold"
              >
                <HeartHandshake className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                Bantu Penuhi Kebutuhan
              </a>
            </div>
          </div>
        </ScrollReveal>

        {items.length === 0 ? (
          <ScrollReveal delay={100}>
            <div className="mt-10 rounded-2xl border border-dashed border-[#E2E8E5] bg-[#F5F7F6] p-10 text-center text-sm text-[#5A6B65]">
              Saat ini belum ada daftar kebutuhan khusus yang dipublikasikan.
              Anda tetap dapat menyalurkan donasi umum melalui informasi
              rekening di bawah.
            </div>
          </ScrollReveal>
        ) : (
          <div className="mt-8 border-t border-[#13201C]">
            {items.map((item, idx) => {
              const percent = Math.min(
                100,
                Math.round(
                  (item.jumlah_terkumpul / Math.max(1, item.target_jumlah)) *
                    100,
                ),
              );
              const isFulfilled = item.status === "terpenuhi";

              return (
                <ScrollReveal key={item.id_kebutuhan} delay={idx * 70}>
                  <div className="group grid items-center gap-5 border-b border-[#E2E8E5] py-7 transition-colors duration-300 hover:bg-[#F5F7F6]/70 lg:grid-cols-12 lg:gap-8 lg:px-3">
                    <div className="lg:col-span-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#EAF1EE] px-3 py-1 text-xs font-bold text-[#1F4A3D]">
                          {formatEnumLabel(item.jenis_kebutuhan)}
                        </span>

                        {isFulfilled ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-[#1F7A4D]">
                            <CheckCircle2 className="h-3 w-3" />
                            Terpenuhi
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF4DE] px-2.5 py-0.5 text-xs font-bold text-[#8A5A00]">
                            <Clock className="h-3 w-3" />
                            Dibutuhkan
                          </span>
                        )}
                      </div>

                      <h3 className="font-editorial mt-2.5 text-2xl font-semibold text-[#13201C] transition-colors group-hover:text-[#1F4A3D]">
                        {item.nama_kebutuhan}
                      </h3>
                    </div>

                    <div className="lg:col-span-5">
                      <div className="h-[6px] w-full overflow-hidden rounded-full bg-[#EAF1EE]">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ease-out ${
                            isFulfilled
                              ? "bg-[#1F7A4D]"
                              : "bg-linear-to-r from-[#C9A24A] to-[#E2C47A]"
                          }`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>

                      <div className="mt-2.5 flex items-center justify-between text-xs text-[#5A6B65] sm:text-sm">
                        <span>
                          <strong className="text-[#13201C]">
                            {item.jumlah_terkumpul.toLocaleString("id-ID")}
                          </strong>{" "}
                          / {item.target_jumlah.toLocaleString("id-ID")}{" "}
                          {item.satuan} terkumpul
                        </span>
                        <span className="font-bold text-[#13201C]">
                          {percent}%
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-2 lg:text-right">
                      <a
                        href="#donasi"
                        className="inline-flex h-10 items-center justify-center rounded-full border border-[#E2E8E5] bg-white px-4 text-xs font-bold text-[#1F4A3D] transition hover:border-[#1F4A3D] hover:bg-[#1F4A3D] hover:text-white"
                      >
                        Bantu ini
                      </a>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
