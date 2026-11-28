"use client";

import { Pencil, KeyRound, Trash2, Phone, MapPin } from "lucide-react";
import { Badge, Button, EmptyTableRow } from "@/components/ui";
import type { PengurusItem } from "../types/pengurus.types";

interface PengurusTableProps {
  pengurusList: PengurusItem[];
  loading: boolean;
  canManage: boolean;
  canResetPassword: boolean;
  onEdit: (item: PengurusItem) => void;
  onResetPassword: (item: PengurusItem) => void;
  onDelete: (item: PengurusItem) => void;
}

export function PengurusTable({
  pengurusList,
  loading,
  canManage,
  canResetPassword,
  onEdit,
  onResetPassword,
  onDelete,
}: PengurusTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E2E8E5] bg-[#F5F7F6] text-xs font-semibold uppercase tracking-wide text-[#5A6B65]">
              <th className="py-3.5 px-4">Nama & Alamat</th>
              <th className="py-3.5 px-4">Jabatan</th>
              <th className="py-3.5 px-4">No. Telepon</th>
              <th className="py-3.5 px-4">Akun Login</th>
              {(canManage || canResetPassword) && (
                <th className="py-3.5 px-4 text-right">Aksi</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8E5] text-sm">
            {pengurusList.length === 0 ? (
              <EmptyTableRow
                colSpan={canManage || canResetPassword ? 5 : 4}
                message="Belum ada data pengurus yang sesuai dengan filter."
              />
            ) : (
              pengurusList.map((item) => (
                <tr key={item.id_pengurus} className="transition-colors hover:bg-[#F5F7F6]">
                  <td className="py-3.5 px-4 max-w-xs">
                    <p className="font-semibold text-[#13201C]">
                      {item.nama_pengurus}
                    </p>
                    <p className="mt-0.5 inline-flex items-start gap-1 text-xs text-[#5A6B65]">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5A6B65]" />
                      <span className="line-clamp-2">{item.alamat}</span>
                    </p>
                  </td>

                  <td className="py-3.5 px-4">
                    <Badge variant="blue">{item.jabatan}</Badge>
                  </td>

                  <td className="whitespace-nowrap px-4 py-3.5 text-xs text-[#5A6B65]">
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-[#5A6B65]" />
                      {item.no_telepon}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <Badge
                      variant="slate"
                      icon={<KeyRound className="w-3 h-3" />}
                      className="font-mono"
                    >
                      {item.username}
                    </Badge>
                  </td>

                  {(canManage || canResetPassword) && (
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        {canResetPassword && (
                          <Button
                            variant="outline-blue"
                            size="xs"
                            disabled={loading}
                            onClick={() => onResetPassword(item)}
                            title="Reset Password ke Default (asuwain123)"
                            icon={<KeyRound className="w-4 h-4" />}
                          />
                        )}

                        {canManage && (
                          <>
                            <Button
                              variant="outline-amber"
                              size="xs"
                              disabled={loading}
                              onClick={() => onEdit(item)}
                              title="Ubah Data Pengurus"
                              icon={<Pencil className="w-4 h-4" />}
                            />

                            <Button
                              variant="outline-red"
                              size="xs"
                              disabled={loading}
                              onClick={() => onDelete(item)}
                              title="Hapus Pengurus & Akun"
                              icon={<Trash2 className="w-4 h-4" />}
                            />
                          </>
                        )}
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
