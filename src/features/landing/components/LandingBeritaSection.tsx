"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Newspaper } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { CmsKegiatanDTO } from "@/features/kegiatan/types/kegiatan.types";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface LandingBeritaSectionProps {
  beritaList: CmsKegiatanDTO[];
}

function formatTanggalIndonesia(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function LandingBeritaSection({
  beritaList,
}: LandingBeritaSectionProps) {
  const [selectedBerita, setSelectedBerita] = useState<CmsKegiatanDTO | null>(
    null,
  );
  const [showAllBerita, setShowAllBerita] = useState(false);
  const [pauseBerita, setPauseBerita] = useState(false);

  const beritaTrackRef = useRef<HTMLDivElement>(null);

  function slideBerita(direction: "prev" | "next") {
    const container = beritaTrackRef.current;
    if (!container) return;

    const step = Math.max(300, Math.round(container.clientWidth * 0.72));
    const maxScrollLeft = container.scrollWidth - container.clientWidth;

    if (direction === "next") {
      if (container.scrollLeft >= maxScrollLeft - 12) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: step, behavior: "smooth" });
      }
    } else if (container.scrollLeft <= 12) {
      container.scrollTo({ left: maxScrollLeft, behavior: "smooth" });
    } else {
      container.scrollBy({ left: -step, behavior: "smooth" });
    }
  }

  useEffect(() => {
    if (showAllBerita || pauseBerita || beritaList.length <= 2) return;
    const timer = setInterval(() => slideBerita("next"), 5200);
    return () => clearInterval(timer);
  }, [showAllBerita, pauseBerita, beritaList.length]);

  const featuredBerita = beritaList[0] ?? null;
  const secondaryBerita = beritaList.slice(1);

  return (
    <>
      <section
        id="berita"
        className="w-full scroll-mt-20 border-b border-[#E2E8E5] bg-[#F5F7F6] py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8E5] pb-8 md:flex-row md:items-end">
              <div>
                <span className="mb-5 block h-[2px] w-14 bg-[#C9A24A]" />
                <h2 className="font-editorial text-4xl font-semibold text-[#13201C] sm:text-5xl">
                  Berita & artikel
                </h2>
                <p className="mt-3 max-w-xl text-sm text-[#5A6B65] sm:text-base">
                  Kabar terbaru, perkembangan anak asuh, dan informasi resmi
                  lembaga.
                </p>
              </div>

              {beritaList.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5">
                  {!showAllBerita && secondaryBerita.length > 1 && (
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Geser berita sebelumnya"
                        onClick={() => slideBerita("prev")}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2E8E5] bg-white text-[#13201C] transition hover:border-[#1F4A3D] hover:bg-[#1F4A3D] hover:text-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Geser berita berikutnya"
                        onClick={() => slideBerita("next")}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2E8E5] bg-white text-[#13201C] transition hover:border-[#1F4A3D] hover:bg-[#1F4A3D] hover:text-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setShowAllBerita((prev) => !prev)}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#E2E8E5] bg-white px-4 text-xs font-bold text-[#1F4A3D] transition hover:border-[#1F4A3D]"
                  >
                    <Newspaper className="h-3.5 w-3.5 text-[#8A6A1F]" />
                    {showAllBerita
                      ? "Mode Unggulan & Geser"
                      : `Lihat Semua (${beritaList.length})`}
                  </button>
                </div>
              )}
            </div>
          </ScrollReveal>

          {beritaList.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-[#E2E8E5] bg-white p-10 text-center text-sm text-[#5A6B65]">
              Belum ada berita atau artikel yang diterbitkan.
            </div>
          ) : showAllBerita ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {beritaList.map((item) => (
                <article
                  key={item.id_kegiatan}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white transition hover:border-[#1F4A3D]/40"
                >
                  <div className="h-48 w-full overflow-hidden bg-[#EAF1EE]">
                    {item.foto_banner ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={item.foto_banner}
                        alt={item.judul_kegiatan}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#5A6B65]">
                        <Newspaper className="h-10 w-10 opacity-40" />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="text-xs font-medium text-[#5A6B65]">
                        {formatTanggalIndonesia(item.tanggal_pelaksanaan)}
                      </span>
                      <h3 className="mt-1.5 line-clamp-2 text-lg font-bold text-[#13201C] group-hover:text-[#1F4A3D]">
                        {item.judul_kegiatan}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#5A6B65]">
                        {item.isi_berita}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedBerita(item)}
                      className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#1F4A3D] hover:text-[#8A6A1F]"
                    >
                      Baca selengkapnya
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 grid gap-6 lg:grid-cols-12">
              {featuredBerita && (
                <ScrollReveal
                  className={
                    secondaryBerita.length > 0
                      ? "lg:col-span-5"
                      : "lg:col-span-12"
                  }
                >
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white transition hover:border-[#1F4A3D]/40">
                    <div className="relative h-60 w-full overflow-hidden bg-[#EAF1EE]">
                      {featuredBerita.foto_banner ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={featuredBerita.foto_banner}
                          alt={featuredBerita.judul_kegiatan}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#0E1F1A] text-[#E2C47A]">
                          <Newspaper className="h-12 w-12 opacity-40" />
                        </div>
                      )}
                      <span className="absolute top-3.5 left-3.5 rounded-full bg-[#1F4A3D] px-3 py-1 text-[11px] font-bold text-white">
                        Kabar Utama
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <span className="text-xs font-medium text-[#5A6B65]">
                          {formatTanggalIndonesia(
                            featuredBerita.tanggal_pelaksanaan,
                          )}
                        </span>
                        <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-[#13201C] group-hover:text-[#1F4A3D]">
                          {featuredBerita.judul_kegiatan}
                        </h3>
                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5A6B65]">
                          {featuredBerita.isi_berita}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedBerita(featuredBerita)}
                        className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#1F4A3D] hover:text-[#8A6A1F]"
                      >
                        Baca artikel utama
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </article>
                </ScrollReveal>
              )}

              {secondaryBerita.length > 0 && (
                <div
                  ref={beritaTrackRef}
                  onMouseEnter={() => setPauseBerita(true)}
                  onMouseLeave={() => setPauseBerita(false)}
                  className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 lg:col-span-7"
                >
                  {secondaryBerita.map((item) => (
                    <article
                      key={item.id_kegiatan}
                      className="group flex w-[82vw] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white transition hover:border-[#1F4A3D]/40 sm:w-[330px]"
                    >
                      <div className="h-44 w-full overflow-hidden bg-[#EAF1EE]">
                        {item.foto_banner ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={item.foto_banner}
                            alt={item.judul_kegiatan}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[#5A6B65]">
                            <Newspaper className="h-10 w-10 opacity-40" />
                          </div>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <span className="text-xs font-medium text-[#5A6B65]">
                            {formatTanggalIndonesia(item.tanggal_pelaksanaan)}
                          </span>
                          <h3 className="mt-1.5 line-clamp-2 text-base font-bold text-[#13201C] group-hover:text-[#1F4A3D]">
                            {item.judul_kegiatan}
                          </h3>
                          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#5A6B65]">
                            {item.isi_berita}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedBerita(item)}
                          className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#1F4A3D] hover:text-[#8A6A1F]"
                        >
                          Baca selengkapnya
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <Modal
        open={Boolean(selectedBerita)}
        title={selectedBerita?.judul_kegiatan || "Detail Berita"}
        maxWidth="2xl"
        onClose={() => setSelectedBerita(null)}
      >
        {selectedBerita && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-[#EAF1EE] px-3 py-1 font-bold text-[#1F4A3D]">
                Berita & Artikel
              </span>
              <span className="text-[#5A6B65]">
                {formatTanggalIndonesia(selectedBerita.tanggal_pelaksanaan)}
              </span>
            </div>

            {selectedBerita.foto_banner && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={selectedBerita.foto_banner}
                alt={selectedBerita.judul_kegiatan}
                className="max-h-80 w-full rounded-xl border border-[#E2E8E5] object-cover"
              />
            )}

            <div className="whitespace-pre-line text-sm leading-relaxed text-[#13201C]">
              {selectedBerita.isi_berita}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
