"use client";

import Link from "next/link";
import {
  Pencil,
  KeyRound,
  Trash2,
  FileText,
  UserCheck,
  GraduationCap,
  Check,
  Minus,
} from "lucide-react";
import { Badge, Button, EmptyTableRow } from "@/components/ui";
import type { AnakPantiItem } from "../types/anak-panti.types";
import { formatEnumLabel } from "../utils/anak-panti.utils";

interface AnakPantiTableProps {
  data: AnakPantiItem[];
  loading: boolean;
  canUpdate: boolean;
  canResetPassword: boolean;
  canDelete: boolean;
  onEdit: (item: AnakPantiItem) => void;
  onResetPassword: (item: AnakPantiItem) => void;
  onDelete: (item: AnakPantiItem) => void;
}

export function AnakPantiTable({
  data,
  loading,
  canUpdate,
  canResetPassword,
  canDelete,
  onEdit,
  onResetPassword,
  onDelete,
}: AnakPantiTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E2E8E5] bg-[#F5F7F6] text-xs font-semibold uppercase tracking-wide text-[#5A6B65]">
              <th className="py-3.5 px-4">Nama Anak & Akun</th>
              <th className="py-3.5 px-4">Tempat, Tanggal Lahir</th>
              <th className="py-3.5 px-4">Kategori Sosial</th>
              <th className="py-3.5 px-4">Status Kepengasuhan</th>
              <th className="py-3.5 px-4">Kelengkapan Berkas</th>
              <th className="py-3.5 px-4">Tanggal Masuk</th>
              <th className="py-3.5 px-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8E5] text-sm">
            {data.length === 0 ? (
              <EmptyTableRow
                colSpan={7}
                message="Tidak ada data anak panti yang sesuai dengan filter."
              />
            ) : (
              data.map((item) => {
                const docBadges = [
                  {
                    key: "kk",
                    label: "KK",
                    title: "Kartu Keluarga",
                    ready: item.kelengkapan_berkas.kk,
                  },
                  {
                    key: "akta",
                    label: "Akta",
                    title: "Akta Kelahiran",
                    ready: item.kelengkapan_berkas.akta,
                  },
                  {
                    key: "ijazah",
                    label: "Ijazah",
                    title: "Ijazah Pendidikan",
                    ready: item.kelengkapan_berkas.ijazah,
                  },
                ];

                const completedPrimaryCount = docBadges.filter(
                  (d) => d.ready,
                ).length;

                return (
                  <tr key={item.id_anak} className="transition-colors hover:bg-[#F5F7F6]">
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#13201C]">
                        {item.nama_anak}
                      </p>
                      <p className="mt-0.5 text-xs text-[#5A6B65]">
                        NIK:{" "}
                        <span className="font-mono">{item.nik || "-"}</span>
                        {item.username && (
                          <>
                            {" "}
                            •{" "}
                            <span className="font-mono text-[#13201C]">
                              {item.username}
                            </span>
                          </>
                        )}
                      </p>
                    </td>

                    <td className="px-4 py-3.5 text-xs text-[#5A6B65]">
                      <p className="font-medium text-[#13201C]">
                        {item.tempat_lahir}, {item.tanggal_lahir_display}
                      </p>
                      <p className="mt-0.5 text-[#5A6B65]">
                        {formatEnumLabel(item.jenis_kelamin)}
                      </p>
                    </td>

                    <td className="py-3.5 px-4">
                      <Badge variant="slate">
                        {formatEnumLabel(item.status_anak)}
                      </Badge>
                    </td>

                    <td className="py-3.5 px-4">
                      {item.is_alumni ? (
                        <div className="space-y-1">
                          <Badge
                            variant="purple"
                            icon={<GraduationCap className="w-3.5 h-3.5" />}
                          >
                            Alumni
                            {item.tahun_lulus ? ` (${item.tahun_lulus})` : ""}
                          </Badge>
                          <div>
                            <Link
                              href="/dashboard/data-alumni"
                              className="text-[11px] font-medium text-[#8A6A1F] hover:underline"
                            >
                              Lihat di Data Alumni
                            </Link>
                          </div>
                        </div>
                      ) : (
                        <Badge
                          variant="emerald"
                          icon={<UserCheck className="w-3.5 h-3.5" />}
                        >
                          Anak Asuh Aktif
                        </Badge>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <Link
                        href={`/dashboard/data-anak-panti/${item.id_anak}`}
                        title="Klik untuk mengelola berkas anak"
                        className="inline-flex flex-wrap items-center gap-1.5 group"
                      >
                        {docBadges.map((doc) => (
                          <span
                            key={doc.key}
                            title={`${doc.title}: ${
                              doc.ready ? "Sudah diunggah" : "Belum ada"
                            }`}
                            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                              doc.ready
                                ? "border-[#1F7A4D]/20 bg-[#EAF1EE] text-[#1F7A4D]"
                                : "border-dashed border-[#E2E8E5] bg-[#F5F7F6] text-[#5A6B65] group-hover:border-[#1F4A3D]/30"
                            }`}
                          >
                            {doc.ready ? (
                              <Check className="w-3 h-3 stroke-[2.5]" />
                            ) : (
                              <Minus className="w-3 h-3" />
                            )}
                            {doc.label}
                          </span>
                        ))}
                      </Link>
                      <p className="mt-1 text-[11px] text-[#5A6B65]">
                        {completedPrimaryCount === 3
                          ? "Dokumen utama lengkap"
                          : `${completedPrimaryCount}/3 dokumen utama`}
                        {item.berkas_count > 0
                          ? ` • Total ${item.berkas_count} file`
                          : ""}
                      </p>
                    </td>

                    <td className="px-4 py-3.5 text-xs text-[#5A6B65]">
                      {item.tanggal_masuk_display}
                    </td>

                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          href={`/dashboard/data-anak-panti/${item.id_anak}`}
                          title="Kelola Berkas Dokumen Anak"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#1F4A3D]/20 bg-[#EAF1EE] px-3 py-1.5 text-xs font-semibold text-[#1F4A3D] transition-all duration-200 hover:bg-[#1F4A3D] hover:text-white active:scale-[0.99]"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          Berkas ({item.berkas_count})
                        </Link>

                        {canResetPassword && Boolean(item.id_user) && (
                          <Button
                            variant="outline-blue"
                            size="xs"
                            disabled={loading}
                            onClick={() => onResetPassword(item)}
                            title="Reset Password ke Default (asuwain123)"
                            icon={<KeyRound className="w-4 h-4" />}
                          />
                        )}

                        {canUpdate && (
                          <Button
                            variant="outline-amber"
                            size="xs"
                            disabled={loading}
                            onClick={() => onEdit(item)}
                            title="Ubah Biodata Anak"
                            icon={<Pencil className="w-4 h-4" />}
                          />
                        )}

                        {canDelete && (
                          <Button
                            variant="outline-red"
                            size="xs"
                            disabled={loading}
                            onClick={() => onDelete(item)}
                            title="Hapus Data Anak"
                            icon={<Trash2 className="w-4 h-4" />}
                          />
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
