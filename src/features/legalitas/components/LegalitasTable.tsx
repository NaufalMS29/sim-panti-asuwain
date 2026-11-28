"use client";

import { ExternalLink, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyTableRow } from "@/components/ui/EmptyTableRow";
import { DokumenLegalitasDTO } from "../types/legalitas.types";

interface LegalitasTableProps {
  items: DokumenLegalitasDTO[];
  onEdit: (item: DokumenLegalitasDTO) => void;
  onDelete: (item: DokumenLegalitasDTO) => void;
}

function getValidityBadge(tanggalBerlaku: string | null) {
  if (!tanggalBerlaku) {
    return <Badge variant="blue">Berlaku Tetap</Badge>;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(`${tanggalBerlaku}T00:00:00`);
  const diffDays = Math.ceil(
    (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diffDays < 0) {
    return <Badge variant="red">Kedaluwarsa ({tanggalBerlaku})</Badge>;
  }
  if (diffDays <= 60) {
    return <Badge variant="amber">Segera Habis ({tanggalBerlaku})</Badge>;
  }
  return <Badge variant="emerald">Aktif s.d. {tanggalBerlaku}</Badge>;
}

export function LegalitasTable({
  items,
  onEdit,
  onDelete,
}: LegalitasTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-200 bg-gray-50 text-xs font-semibold tracking-wider text-gray-600 uppercase">
            <tr>
              <th className="px-4 py-3.5">Nama Dokumen</th>
              <th className="px-4 py-3.5">Nomor & Penerbit</th>
              <th className="px-4 py-3.5">Tanggal Terbit</th>
              <th className="px-4 py-3.5">Masa Berlaku</th>
              <th className="px-4 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {items.length === 0 ? (
              <EmptyTableRow
                colSpan={5}
                message="Belum ada arsip dokumen legalitas yang tersimpan."
              />
            ) : (
              items.map((item) => (
                <tr
                  key={item.id_legalitas}
                  className="transition hover:bg-gray-50/80"
                >
                  <td className="px-4 py-3.5 font-semibold text-gray-900">
                    {item.nama_dokumen}
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-mono text-xs font-semibold text-blue-700">
                      {item.nomor_dokumen}
                    </p>
                    <p className="text-xs text-gray-500">{item.penerbit}</p>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-gray-700">
                    {item.tanggal_terbit || "-"}
                  </td>
                  <td className="px-4 py-3.5">
                    {getValidityBadge(item.tanggal_berlaku)}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      <a
                        href={item.file_path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Lihat File
                      </a>
                      <Button
                        variant="outline-amber"
                        size="xs"
                        aria-label="Edit dokumen"
                        icon={<Pencil className="h-3.5 w-3.5" />}
                        onClick={() => onEdit(item)}
                      />
                      <Button
                        variant="outline-red"
                        size="xs"
                        aria-label="Hapus dokumen"
                        icon={<Trash2 className="h-3.5 w-3.5" />}
                        onClick={() => onDelete(item)}
                      />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
