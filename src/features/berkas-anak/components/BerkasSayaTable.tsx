"use client";

import { Eye, FolderOpen } from "lucide-react";
import { Badge, Button } from "@/components/ui";
import type { BerkasAnakItem } from "../types/berkas-anak.types";
import { formatEnumLabel } from "../utils/berkas-anak.utils";

interface BerkasSayaTableProps {
  berkasList: BerkasAnakItem[];
  totalUploaded: number;
  onPreview: (item: BerkasAnakItem) => void;
}

export function BerkasSayaTable({
  berkasList,
  totalUploaded,
  onPreview,
}: BerkasSayaTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-sm">
      {berkasList.length === 0 ? (
        <div className="p-12 text-center space-y-2">
          <FolderOpen className="mx-auto h-9 w-9 text-[#5A6B65]" />
          <p className="text-sm font-semibold text-[#13201C]">
            {totalUploaded === 0
              ? "Belum ada berkas dokumen yang diunggah"
              : "Tidak ada berkas yang sesuai dengan filter"}
          </p>
          <p className="mx-auto max-w-md text-xs text-[#5A6B65]">
            {totalUploaded === 0
              ? "Dokumen seperti Kartu Keluarga, Akta Kelahiran, Rapor, dan Ijazah Anda akan muncul di sini setelah diunggah oleh pengurus panti."
              : "Coba ubah kata kunci pencarian atau pilih kategori dokumen lainnya."}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8E5] bg-[#F5F7F6] text-xs font-semibold uppercase tracking-wide text-[#5A6B65]">
                <th className="py-3.5 px-4">Kategori Berkas</th>
                <th className="py-3.5 px-4">Nama / Keterangan Dokumen</th>
                <th className="py-3.5 px-4">Tanggal Unggah</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8E5] text-sm">
              {berkasList.map((item) => (
                <tr key={item.id_berkas} className="transition-colors hover:bg-[#F5F7F6]">
                  <td className="py-3.5 px-4">
                    <Badge variant="slate">
                      {formatEnumLabel(item.jenis_berkas)}
                    </Badge>
                  </td>
                  <td className="px-4 py-3.5 text-xs font-medium text-[#13201C]">
                    {item.nama_file}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#5A6B65]">
                    {item.uploaded_at}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <Button
                        variant="outline-blue"
                        size="sm"
                        className="px-3 py-1.5"
                        icon={<Eye className="w-3.5 h-3.5" />}
                        onClick={() => onPreview(item)}
                      >
                        Pratinjau
                      </Button>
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
