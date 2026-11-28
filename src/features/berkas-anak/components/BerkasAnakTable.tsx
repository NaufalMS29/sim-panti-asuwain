"use client";

import { Eye, FolderOpen, Trash2 } from "lucide-react";
import { Badge, Button } from "@/components/ui";
import type { BerkasAnakItem } from "../types/berkas-anak.types";
import { formatEnumLabel } from "../utils/berkas-anak.utils";

interface BerkasAnakTableProps {
  berkasList: BerkasAnakItem[];
  canManage: boolean;
  loading: boolean;
  onPreview: (item: BerkasAnakItem) => void;
  onDelete: (item: BerkasAnakItem) => void;
}

export function BerkasAnakTable({
  berkasList,
  canManage,
  loading,
  onPreview,
  onDelete,
}: BerkasAnakTableProps) {
  return (
    <div
      className={`${
        canManage ? "lg:col-span-2" : "lg:col-span-3"
      } overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-sm`}
    >
      {berkasList.length === 0 ? (
        <div className="p-10 text-center space-y-2">
          <FolderOpen className="mx-auto h-8 w-8 text-[#5A6B65]" />
          <p className="text-sm font-semibold text-[#13201C]">
            Belum ada berkas dokumen
          </p>
          <p className="text-xs leading-relaxed text-[#5A6B65]">
            Unggah KK, Akta Kelahiran, Ijazah, KTP, atau Rapor anak pada form di
            samping.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8E5] bg-[#F5F7F6] text-xs font-semibold uppercase tracking-wide text-[#5A6B65]">
                <th className="py-3 px-4">Jenis Berkas</th>
                <th className="py-3 px-4">Nama / Keterangan</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8E5] text-sm">
              {berkasList.map((item) => (
                <tr key={item.id_berkas} className="transition-colors hover:bg-[#F5F7F6]">
                  <td className="py-3 px-4">
                    <Badge variant="slate">
                      {formatEnumLabel(item.jenis_berkas)}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-[#13201C]">
                    {item.nama_file}
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <Button
                        variant="outline-blue"
                        size="sm"
                        className="px-3 py-2"
                        icon={<Eye className="w-3.5 h-3.5" />}
                        onClick={() => onPreview(item)}
                      >
                        Pratinjau
                      </Button>

                      {canManage && (
                        <Button
                          variant="outline-red"
                          size="xs"
                          disabled={loading}
                          onClick={() => onDelete(item)}
                          title="Hapus Berkas"
                          icon={<Trash2 className="w-4 h-4" />}
                        />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
