"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
} from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { CmsKegiatanDTO } from "@/features/kegiatan/types/kegiatan.types";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface LandingKegiatanSectionProps {
  kegiatanList: CmsKegiatanDTO[];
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

export function LandingKegiatanSection({
  kegiatanList,
}: LandingKegiatanSectionProps) {
  const [selectedKegiatan, setSelectedKegiatan] =
    useState<CmsKegiatanDTO | null>(null);
  const [showAllKegiatan, setShowAllKegiatan] = useState(false);
  const [pauseKegiatan, setPauseKegiatan] = useState(false);

  const kegiatanTrackRef = useRef<HTMLDivElement>(null);

  function slideKegiatan(direction: "prev" | "next") {
    const container = kegiatanTrackRef.current;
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
    if (showAllKegiatan || pauseKegiatan || kegiatanList.length <= 1) return;
    const timer = setInterval(() => slideKegiatan("next"), 4500);
    return () => clearInterval(timer);
  }, [showAllKegiatan, pauseKegiatan, kegiatanList.length]);

  return (
    <>
      <section
        id="kegiatan"
        className="w-full scroll-mt-20 border-b border-[#E2E8E5] bg-white py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8E5] pb-8 md:flex-row md:items-end">
              <div>
                <span className="mb-5 block h-[2px] w-14 bg-[#C9A24A]" />
                <h2 className="font-editorial text-4xl font-semibold text-[#13201C] sm:text-5xl">
                  Kegiatan panti asuhan
                </h2>
                <p className="mt-3 max-w-xl text-sm text-[#5A6B65] sm:text-base">
                  Agenda pembinaan, pendidikan, dan kegiatan bersama anak asuh.
                </p>
              </div>

              {kegiatanList.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5">
                  {!showAllKegiatan && kegiatanList.length > 1 && (
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Geser kegiatan sebelumnya"
                        onClick={() => slideKegiatan("prev")}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2E8E5] bg-white text-[#13201C] transition hover:border-[#1F4A3D] hover:bg-[#1F4A3D] hover:text-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Geser kegiatan berikutnya"
                        onClick={() => slideKegiatan("next")}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2E8E5] bg-white text-[#13201C] transition hover:border-[#1F4A3D] hover:bg-[#1F4A3D] hover:text-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setShowAllKegiatan((prev) => !prev)}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#E2E8E5] bg-[#F5F7F6] px-4 text-xs font-bold text-[#1F4A3D] transition hover:border-[#1F4A3D]"
                  >
                    <LayoutGrid className="h-3.5 w-3.5 text-[#8A6A1F]" />
                    {showAllKegiatan
                      ? "Mode Geser"
                      : `Lihat Semua (${kegiatanList.length})`}
                  </button>
                </div>
              )}
            </div>
          </ScrollReveal>

          {kegiatanList.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-[#E2E8E5] bg-[#F5F7F6] p-10 text-center text-sm text-[#5A6B65]">
              Belum ada agenda atau dokumentasi kegiatan yang dipublikasikan.
            </div>
          ) : (
            <div
              ref={kegiatanTrackRef}
              onMouseEnter={() => setPauseKegiatan(true)}
              onMouseLeave={() => setPauseKegiatan(false)}
              className={
                showAllKegiatan
                  ? "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                  : "no-scrollbar mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
              }
            >
              {kegiatanList.map((item) => (
                <article
                  key={item.id_kegiatan}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8E5] bg-[#F5F7F6] transition-all duration-300 hover:border-[#1F4A3D]/40 hover:bg-white ${
                    showAllKegiatan
                      ? ""
                      : "w-[85vw] shrink-0 snap-start sm:w-[360px]"
                  }`}
                >
                  <div className="relative h-52 w-full overflow-hidden bg-[#EAF1EE]">
                    {item.foto_banner ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={item.foto_banner}
                        alt={item.judul_kegiatan}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#1F4A3D]">
                        <CalendarDays className="h-10 w-10 opacity-40" />
                      </div>
                    )}
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#13201C]">
                      <CalendarDays className="h-3 w-3 text-[#8A6A1F]" />
                      {formatTanggalIndonesia(item.tanggal_pelaksanaan)}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="line-clamp-2 text-lg font-bold text-[#13201C] transition-colors group-hover:text-[#1F4A3D]">
                        {item.judul_kegiatan}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#5A6B65]">
                        {item.isi_berita}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedKegiatan(item)}
                      className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#1F4A3D] transition hover:text-[#8A6A1F]"
                    >
                      Lihat detail kegiatan
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Modal
        open={Boolean(selectedKegiatan)}
        title={selectedKegiatan?.judul_kegiatan || "Detail Kegiatan"}
        maxWidth="2xl"
        onClose={() => setSelectedKegiatan(null)}
      >
        {selectedKegiatan && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-[#EAF1EE] px-3 py-1 font-bold text-[#1F4A3D]">
                Kegiatan Panti
              </span>
              <span className="text-[#5A6B65]">
                {formatTanggalIndonesia(selectedKegiatan.tanggal_pelaksanaan)}
              </span>
            </div>

            {selectedKegiatan.foto_banner && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={selectedKegiatan.foto_banner}
                alt={selectedKegiatan.judul_kegiatan}
                className="max-h-80 w-full rounded-xl border border-[#E2E8E5] object-cover"
              />
            )}

            <div className="whitespace-pre-line text-sm leading-relaxed text-[#13201C]">
              {selectedKegiatan.isi_berita}
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
