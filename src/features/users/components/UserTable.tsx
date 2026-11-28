"use client";

import { Pencil, KeyRound, Trash2, Mail, Globe, Lock } from "lucide-react";
import { Badge, Button, EmptyTableRow } from "@/components/ui";
import type { BadgeVariant } from "@/components/ui";
import type { UserManagementItem } from "../types/users.types";

interface UserTableProps {
  users: UserManagementItem[];
  currentUserId: number | null;
  loading: boolean;
  onEdit: (user: UserManagementItem) => void;
  onResetDefaultPassword: (user: UserManagementItem) => void;
  onDelete: (user: UserManagementItem) => void;
}

function getRoleBadgeVariant(roleName: string): BadgeVariant {
  const key = roleName.toLowerCase();
  if (key === "admin") return "purple";
  if (key.includes("pengurus")) return "blue";
  if (key.includes("anak")) return "amber";
  return "emerald";
}

export function UserTable({
  users,
  currentUserId,
  loading,
  onEdit,
  onResetDefaultPassword,
  onDelete,
}: UserTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E2E8E5] bg-[#F5F7F6] text-xs font-semibold uppercase tracking-wide text-[#5A6B65]">
              <th className="py-3.5 px-4">Akun & Profil</th>
              <th className="py-3.5 px-4">Role</th>
              <th className="py-3.5 px-4">Metode Autentikasi</th>
              <th className="py-3.5 px-4">Terdaftar</th>
              <th className="py-3.5 px-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8E5] text-sm">
            {users.length === 0 ? (
              <EmptyTableRow
                colSpan={5}
                message="Tidak ada akun pengguna yang sesuai dengan filter."
              />
            ) : (
              users.map((u) => {
                const isSelf =
                  currentUserId !== null && u.id_user === currentUserId;
                return (
                  <tr key={u.id_user} className="transition-colors hover:bg-[#F5F7F6]">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-[#13201C]">
                          {u.username}
                        </span>
                        {isSelf && (
                          <Badge variant="slate" className="text-[10px] py-0">
                            Anda
                          </Badge>
                        )}
                      </div>
                      {u.email && (
                        <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#5A6B65]">
                          <Mail className="h-3 w-3 text-[#5A6B65]" />
                          {u.email}
                        </p>
                      )}
                      <p className="mt-0.5 text-[11px] text-[#5A6B65]">
                        {u.linked_name
                          ? `Profil Terkait: ${u.linked_name}`
                          : "Belum tertaut profil detail"}
                      </p>
                    </td>

                    <td className="py-3.5 px-4">
                      <Badge variant={getRoleBadgeVariant(u.nama_role)}>
                        {u.nama_role}
                      </Badge>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1.5">
                        {u.has_password && (
                          <Badge
                            variant="slate"
                            icon={<Lock className="w-3 h-3" />}
                          >
                            Password
                          </Badge>
                        )}
                        {u.has_google && (
                          <Badge
                            variant="blue"
                            icon={<Globe className="w-3 h-3" />}
                          >
                            Google
                          </Badge>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-3.5 text-xs text-[#5A6B65]">
                      {u.created_at}
                    </td>

                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <Button
                          variant="outline-blue"
                          size="xs"
                          disabled={loading}
                          onClick={() => onResetDefaultPassword(u)}
                          title="Reset Password ke Default (asuwain123)"
                          icon={<KeyRound className="w-4 h-4" />}
                        />

                        <Button
                          variant="outline-amber"
                          size="xs"
                          disabled={loading}
                          onClick={() => onEdit(u)}
                          title="Ubah Username, Email, atau Role"
                          icon={<Pencil className="w-4 h-4" />}
                        />

                        {!isSelf && (
                          <Button
                            variant="outline-red"
                            size="xs"
                            disabled={loading}
                            onClick={() => onDelete(u)}
                            title="Hapus Akun"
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
