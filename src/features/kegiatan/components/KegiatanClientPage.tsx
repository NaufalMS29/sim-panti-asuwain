"use client";

import { useMemo, useState, useTransition } from "react";
import { KategoriKonten } from "@prisma/client";
import { CalendarDays, Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { EmptyTableRow } from "@/components/ui/EmptyTableRow";
import { deleteKegiatanAction } from "../actions/kegiatan.actions";
import type { CmsKegiatanDTO } from "../types/kegiatan.types";
import { KegiatanFormModal } from "./KegiatanFormModal";

interface KegiatanClientPageProps {
  kategori: KategoriKonten;
  initialData: CmsKegiatanDTO[];
  canManage: boolean;
}

export function KegiatanClientPage({
  kategori,
  initialData,
  canManage,
}: KegiatanClientPageProps) {
  const isBerita = kategori === "berita";

  const [searchQuery, setSearchQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CmsKegiatanDTO | null>(null);
  const [viewingItem, setViewingItem] = useState<CmsKegiatanDTO | null>(null);
  const [deletingItem, setDeletingItem] = useState<CmsKegiatanDTO | null>(null);
  const [banner, setBanner] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isDeleting, startDelete] = useTransition();

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return initialData;
    return initialData.filter(
      (item) =>
        item.judul_kegiatan.toLowerCase().includes(q) ||
        item.isi_berita.toLowerCase().includes(q),
    );
  }, [initialData, searchQuery]);

  function handleConfirmDelete() {
    if (!deletingItem) return;
    startDelete(async () => {
      const res = await deleteKegiatanAction(deletingItem.id_kegiatan);
      setDeletingItem(null);
      setBanner({
        type: res.success ? "success" : "error",
        message: res.message,
      });
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-editorial text-3xl font-semibold text-[#13201C] sm:text-4xl">
            {isBerita
              ? "Berita & Artikel Panti"
              : "Jadwal & Dokumentasi Kegiatan"}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#5A6B65]">
            {isBerita
              ? "Informasi kabar terbaru, prestasi anak asuh, dan pengumuman resmi panti."
              : "Agenda kegiatan sosial, pembinaan anak asuh, serta dokumentasi acara panti."}
          </p>
        </div>

        {canManage && (
          <Button
            variant="primary"
            size="md"
            icon={<Plus className="h-4 w-4" />}
            onClick={() => {
              setEditingItem(null);
              setIsFormOpen(true);
            }}
          >
            {isBerita ? "Tulis Berita" : "Tambah Kegiatan"}
          </Button>
        )}
      </div>

      {banner && (
        <AlertBanner
          type={banner.type}
          message={banner.message}
          onClose={() => setBanner(null)}
        />
      )}

      {/* Pencarian */}
      <div className="rounded-2xl border border-[#E2E8E5] bg-white p-4 shadow-sm">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A6B65]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label={isBerita ? "Cari berita" : "Cari kegiatan"}
            placeholder={
              isBerita
                ? "Cari judul atau isi berita..."
                : "Cari nama kegiatan..."
            }
            className="w-full rounded-full border border-[#E2E8E5] bg-[#F5F7F6] py-2.5 pl-9 pr-4 text-sm text-[#13201C] placeholder:text-[#5A6B65] focus:border-[#1F4A3D]/40 focus:outline-none focus:ring-4 focus:ring-[#1F4A3D]/10"
          />
        </div>
      </div>

      {/* Tabel Data */}
      <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#E2E8E5] bg-[#F5F7F6] text-xs font-semibold tracking-wide text-[#5A6B65] uppercase">
              <tr>
                <th className="w-24 px-4 py-3.5">Banner</th>
                <th className="px-4 py-3.5">
                  {isBerita ? "Judul Berita" : "Nama Kegiatan"}
                </th>
                <th className="w-40 px-4 py-3.5">Tanggal</th>
                <th className="px-4 py-3.5">Ringkasan</th>
                <th className="w-36 px-4 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8E5]">
              {filteredItems.length === 0 ? (
                <EmptyTableRow
                  colSpan={5}
                  message={
                    isBerita
                      ? "Belum ada berita atau artikel yang dipublikasikan."
                      : "Belum ada jadwal kegiatan yang dipublikasikan."
                  }
                />
              ) : (
                filteredItems.map((item) => (
                  <tr key={item.id_kegiatan} className="transition-colors hover:bg-[#F5F7F6]">
                    <td className="px-4 py-3">
                      {item.foto_banner ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={item.foto_banner}
                          alt={item.judul_kegiatan}
                          className="h-12 w-20 rounded-xl border border-[#E2E8E5] object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-20 items-center justify-center rounded-xl border border-dashed border-[#E2E8E5] bg-[#F5F7F6] text-[10px] text-[#5A6B65]">
                          Tanpa Foto
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#13201C]">
                      {item.judul_kegiatan}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant="blue"
                        icon={<CalendarDays className="h-3 w-3" />}
                      >
                        {item.tanggal_pelaksanaan}
                      </Badge>
                    </td>
                    <td className="max-w-md px-4 py-3 text-xs text-[#5A6B65]">
                      <p className="line-clamp-2">{item.isi_berita}</p>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <Button
                          variant="outline-blue"
                          size="xs"
                          aria-label="Baca selengkapnya"
                          icon={<Eye className="h-3.5 w-3.5" />}
                          onClick={() => setViewingItem(item)}
                        />
                        {canManage && (
                          <>
                            <Button
                              variant="outline-amber"
                              size="xs"
                              aria-label="Edit"
                              icon={<Pencil className="h-3.5 w-3.5" />}
                              onClick={() => {
                                setEditingItem(item);
                                setIsFormOpen(true);
                              }}
                            />
                            <Button
                              variant="outline-red"
                              size="xs"
                              aria-label="Hapus"
                              icon={<Trash2 className="h-3.5 w-3.5" />}
                              onClick={() => setDeletingItem(item)}
                            />
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Detail Baca */}
      <Modal
        open={Boolean(viewingItem)}
        title={viewingItem?.judul_kegiatan || "Detail"}
        maxWidth="2xl"
        onClose={() => setViewingItem(null)}
      >
        {viewingItem && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="blue" icon={<CalendarDays className="h-3 w-3" />}>
                {viewingItem.tanggal_pelaksanaan}
              </Badge>
            </div>
            {viewingItem.foto_banner && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={viewingItem.foto_banner}
                alt={viewingItem.judul_kegiatan}
                className="max-h-72 w-full rounded-2xl border border-[#E2E8E5] object-cover"
              />
            )}
            <div className="whitespace-pre-line text-sm leading-relaxed text-[#13201C]">
              {viewingItem.isi_berita}
            </div>
          </div>
        )}
      </Modal>

      {/* Modal Form Tambah / Edit (Khusus Admin & Pengurus) */}
      {canManage && (
        <>
          <KegiatanFormModal
            key={editingItem ? `edit-${editingItem.id_kegiatan}` : "create"}
            open={isFormOpen}
            kategori={kategori}
            editingItem={editingItem}
            onClose={() => {
              setIsFormOpen(false);
              setEditingItem(null);
            }}
          />

          <ConfirmModal
            open={Boolean(deletingItem)}
            title={isBerita ? "Hapus Berita" : "Hapus Jadwal Kegiatan"}
            description={
              <>
                Apakah Anda yakin ingin menghapus{" "}
                <strong>{deletingItem?.judul_kegiatan}</strong>?
              </>
            }
            loading={isDeleting}
            onConfirm={handleConfirmDelete}
            onClose={() => setDeletingItem(null)}
          />
        </>
      )}
    </div>
  );
}
