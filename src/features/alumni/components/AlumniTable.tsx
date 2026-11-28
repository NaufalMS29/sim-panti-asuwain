"use client";

import Link from "next/link";
import {
  FileText,
  GraduationCap,
  MapPin,
  Pencil,
  Phone,
  Trash2,
} from "lucide-react";
import { Badge, Button, EmptyTableRow } from "@/components/ui";
import type { AlumniListItem } from "../types/alumni.types";
import { getBiodataSubline } from "../utils/alumni.utils";

interface AlumniTableProps {
  data: AlumniListItem[];
  loading: boolean;
  canManage: boolean;
  onEdit: (item: AlumniListItem) => void;
  onDelete: (item: AlumniListItem) => void;
}

export function AlumniTable({
  data,
  loading,
  canManage,
  onEdit,
  onDelete,
}: AlumniTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E2E8E5] bg-[#F5F7F6] text-xs font-semibold uppercase tracking-wide text-[#5A6B65]">
              <th className="py-3.5 px-4">Nama Alumni</th>
              <th className="py-3.5 px-4">Tahun Lulus</th>
              <th className="py-3.5 px-4">Pekerjaan / Aktivitas</th>
              <th className="py-3.5 px-4">Kontak & Domisili</th>
              <th className="py-3.5 px-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8E5] text-sm">
            {data.length === 0 ? (
              <EmptyTableRow
                colSpan={5}
                message="Tidak ada data alumni yang sesuai dengan filter."
              />
            ) : (
              data.map((item) => {
                const biodataSubline = getBiodataSubline(item);

                return (
                  <tr key={item.id_alumni} className="transition-colors hover:bg-[#F5F7F6]">
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#13201C]">
                        {item.nama_anak}
                      </p>
                      {biodataSubline && (
                        <p className="mt-0.5 text-xs text-[#5A6B65]">
                          {biodataSubline}
                        </p>
                      )}
                      {item.nik && (
                        <p className="mt-0.5 font-mono text-[11px] text-[#5A6B65]">
                          NIK: {item.nik}
                        </p>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <Badge
                        variant="purple"
                        icon={<GraduationCap className="w-3.5 h-3.5" />}
                      >
                        Lulus {item.tahun_lulus}
                      </Badge>
                    </td>

                    <td className="py-3.5 px-4 text-xs">
                      <p className="font-semibold text-[#13201C]">
                        {item.pekerjaan_sekarang || "Belum diperbarui"}
                      </p>
                    </td>

                    <td className="space-y-1 px-4 py-3.5 text-xs text-[#5A6B65]">
                      <p className="inline-flex items-center gap-1.5 font-mono text-[#13201C]">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-[#5A6B65]" />
                        {item.kontak || "-"}
                      </p>
                      <p className="flex items-start gap-1.5 text-[#5A6B65]">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5A6B65]" />
                        <span className="line-clamp-2">
                          {item.alamat_sekarang || "-"}
                        </span>
                      </p>
                    </td>

                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          href={`/dashboard/data-anak-panti/${item.id_anak}`}
                          title="Lihat Arsip Berkas Dokumen Alumni"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#1F4A3D]/20 bg-[#EAF1EE] px-3 py-1.5 text-xs font-semibold text-[#1F4A3D] transition-all duration-200 hover:bg-[#1F4A3D] hover:text-white active:scale-[0.99]"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          Berkas
                        </Link>

                        {canManage && (
                          <>
                            <Button
                              variant="outline-amber"
                              size="xs"
                              disabled={loading}
                              onClick={() => onEdit(item)}
                              title="Perbarui Data Alumni"
                              icon={<Pencil className="w-4 h-4" />}
                            />

                            <Button
                              variant="outline-red"
                              size="xs"
                              disabled={loading}
                              onClick={() => onDelete(item)}
                              title="Hapus Status Alumni"
                              icon={<Trash2 className="w-4 h-4" />}
                            />
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
