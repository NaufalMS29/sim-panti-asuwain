"use client";

import { Pencil, Trash2 } from "lucide-react";
import { Badge, Button } from "@/components/ui";
import type { DonaturItem } from "../../types/donasi.types";
import { formatEnumLabel, formatRupiah } from "../../utils/donasi.utils";

interface DonaturTableProps {
  donaturList: DonaturItem[];
  canManage: boolean;
  onEdit: (item: DonaturItem) => void;
  onDelete: (item: DonaturItem) => void;
}

export function DonaturTable({
  donaturList,
  canManage,
  onEdit,
  onDelete,
}: DonaturTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E2E8E5] bg-[#F5F7F6] text-xs font-semibold text-[#5A6B65] uppercase">
              <th className="py-3.5 px-4">Nama Donatur</th>
              <th className="py-3.5 px-4">Tipe & Frekuensi</th>
              <th className="py-3.5 px-4">Kontak & Alamat</th>
              <th className="py-3.5 px-4">Kontribusi Terverifikasi</th>
              {canManage && <th className="py-3.5 px-4 text-right">Aksi</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8E5] text-sm">
            {donaturList.length === 0 ? (
              <tr>
                <td
                  colSpan={canManage ? 5 : 4}
                  className="py-10 text-center text-sm text-[#5A6B65]"
                >
                  Tidak ada data donatur yang sesuai.
                </td>
              </tr>
            ) : (
              donaturList.map((item) => (
                <tr
                  key={item.id_donatur}
                  className="transition-colors duration-200 hover:bg-[#F5F7F6]"
                >
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-[#13201C]">
                      {item.nama_donatur}
                    </p>
                    {item.username && (
                      <p className="mt-0.5 text-[11px] font-mono text-[#1F4A3D]">
                        Akun Portal: {item.username}
                      </p>
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-xs">
                    <Badge variant="purple">
                      {formatEnumLabel(item.tipe_donatur)}
                    </Badge>
                    {item.frekuensi_donasi && (
                      <p className="mt-1 text-[#5A6B65]">
                        Frekuensi: {item.frekuensi_donasi}
                      </p>
                    )}
                  </td>

                  <td className="space-y-0.5 py-3.5 px-4 text-xs text-[#5A6B65]">
                    <p className="font-mono text-[#13201C]">
                      {item.no_telepon || "-"}
                    </p>
                    {item.email && <p>{item.email}</p>}
                    {item.alamat && (
                      <p className="line-clamp-1 text-[#5A6B65]">
                        {item.alamat}
                      </p>
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-xs">
                    <p className="font-bold text-[#1F4A3D]">
                      {formatRupiah(item.total_donasi_uang)}
                    </p>
                    <p className="mt-0.5 text-[#5A6B65]">
                      {item.total_transaksi} transaksi terverifikasi
                    </p>
                  </td>

                  {canManage && (
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Button
                          type="button"
                          variant="outline-blue"
                          size="xs"
                          onClick={() => onEdit(item)}
                          title="Ubah Data Donatur"
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          type="button"
                          variant="outline-red"
                          size="xs"
                          onClick={() => onDelete(item)}
                          title="Hapus Data Donatur"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
