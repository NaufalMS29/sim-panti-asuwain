"use client";

import { Pencil, Trash2, UserCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EmptyTableRow } from "@/components/ui/EmptyTableRow";
import type { CmsStrukturDTO } from "../../types/cms.types";

interface StrukturTableProps {
  items: CmsStrukturDTO[];
  onEdit: (item: CmsStrukturDTO) => void;
  onDelete: (item: CmsStrukturDTO) => void;
}

export function StrukturTable({ items, onEdit, onDelete }: StrukturTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#E2E8E5] bg-[#F5F7F6] text-xs font-semibold tracking-wide text-[#5A6B65] uppercase">
            <tr>
              <th className="w-20 px-4 py-3.5">Urutan</th>
              <th className="px-4 py-3.5">Foto</th>
              <th className="px-4 py-3.5">Nama Pengurus</th>
              <th className="px-4 py-3.5">Jabatan</th>
              <th className="px-4 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E2E8E5]">
            {items.length === 0 ? (
              <EmptyTableRow
                colSpan={5}
                message="Belum ada data struktur organisasi."
              />
            ) : (
              items.map((item) => (
                <tr key={item.id_struktur} className="transition-colors hover:bg-[#F5F7F6]">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-[#5A6B65]">
                    #{item.urutan}
                  </td>
                  <td className="px-4 py-3">
                    {item.foto ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={item.foto}
                        alt={item.nama_pengurus}
                        className="h-10 w-10 rounded-full border border-[#E2E8E5] object-cover"
                      />
                    ) : (
                      <UserCircle2 className="h-10 w-10 text-[#5A6B65]/50" />
                    )}
                  </td>
                  <td className="px-4 py-3 font-semibold text-[#13201C]">
                    {item.nama_pengurus}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="blue">{item.jabatan}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1.5">
                      <Button
                        variant="outline-amber"
                        size="xs"
                        aria-label="Edit pengurus"
                        icon={<Pencil className="h-3.5 w-3.5" />}
                        onClick={() => onEdit(item)}
                      />
                      <Button
                        variant="outline-red"
                        size="xs"
                        aria-label="Hapus pengurus"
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
