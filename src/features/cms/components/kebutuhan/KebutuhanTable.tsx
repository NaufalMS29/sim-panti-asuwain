"use client";

import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EmptyTableRow } from "@/components/ui/EmptyTableRow";
import { CmsKebutuhanDTO } from "../../types/cms.types";
import { formatEnumLabel } from "../../utils/format";

interface KebutuhanTableProps {
  items: CmsKebutuhanDTO[];
  onEdit: (item: CmsKebutuhanDTO) => void;
  onDelete: (item: CmsKebutuhanDTO) => void;
}

export function KebutuhanTable({
  items,
  onEdit,
  onDelete,
}: KebutuhanTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-200 bg-gray-50 text-xs font-semibold text-gray-600 uppercase">
            <tr>
              <th className="px-4 py-3.5">Nama Kebutuhan</th>
              <th className="px-4 py-3.5">Jenis</th>
              <th className="px-4 py-3.5">Progres Pemenuhan</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {items.length === 0 ? (
              <EmptyTableRow
                colSpan={5}
                message="Belum ada daftar kebutuhan panti yang dipublikasikan."
              />
            ) : (
              items.map((item) => {
                const percent = Math.min(
                  100,
                  Math.round(
                    (item.jumlah_terkumpul / Math.max(1, item.target_jumlah)) *
                      100,
                  ),
                );
                const isFulfilled = item.status === "terpenuhi";

                return (
                  <tr key={item.id_kebutuhan} className="hover:bg-gray-50/80">
                    <td className="px-4 py-3.5 font-semibold text-gray-900">
                      {item.nama_kebutuhan}
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant="slate">
                        {formatEnumLabel(item.jenis_kebutuhan)}
                      </Badge>
                    </td>
                    <td className="w-64 px-4 py-3.5">
                      <div className="flex justify-between text-xs text-gray-700">
                        <span>
                          {item.jumlah_terkumpul.toLocaleString("id-ID")} /{" "}
                          {item.target_jumlah.toLocaleString("id-ID")}{" "}
                          {item.satuan}
                        </span>
                        <span className="font-semibold">{percent}%</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                        <div
                          className={`h-full rounded-full ${
                            isFulfilled ? "bg-emerald-600" : "bg-blue-700"
                          }`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant={isFulfilled ? "emerald" : "amber"}>
                        {formatEnumLabel(item.status)}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex gap-1.5">
                        <Button
                          variant="outline-amber"
                          size="xs"
                          aria-label="Edit kebutuhan"
                          icon={<Pencil className="h-3.5 w-3.5" />}
                          onClick={() => onEdit(item)}
                        />
                        <Button
                          variant="outline-red"
                          size="xs"
                          aria-label="Hapus kebutuhan"
                          icon={<Trash2 className="h-3.5 w-3.5" />}
                          onClick={() => onDelete(item)}
                        />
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
