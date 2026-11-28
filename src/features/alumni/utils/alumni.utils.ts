import type { AlumniListItem } from "../types/alumni.types";

function escapeCsvCell(value: string | number | null | undefined): string {
  const str = value === null || value === undefined ? "" : String(value);
  return `"${str.replace(/"/g, '""')}"`;
}

export function getBiodataSubline(item: AlumniListItem): string {
  if (item.jenis_kelamin === "L") return "Laki-laki";
  if (item.jenis_kelamin === "P") return "Perempuan";
  return item.jenis_kelamin;
}

export function exportAlumniToCsv(data: AlumniListItem[]): void {
  const headers = [
    "No",
    "Nama Lengkap Alumni",
    "NIK",
    "Tahun Lulus",
    "Pekerjaan / Aktivitas Saat Ini",
    "Kontak / No. HP",
    "Alamat Domisili Sekarang",
  ];

  const rows = data.map((item, idx) =>
    [
      idx + 1,
      item.nama_anak,
      item.nik ? `\t${item.nik}` : "-",
      item.tahun_lulus,
      item.pekerjaan_sekarang || "-",
      item.kontak ? `\t${item.kontak}` : "-",
      item.alamat_sekarang || "-",
    ]
      .map(escapeCsvCell)
      .join(","),
  );

  const csvContent = `\uFEFF${[headers.map(escapeCsvCell).join(","), ...rows].join("\r\n")}`;
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const todayStr = new Date().toISOString().split("T")[0];
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `rekap-data-alumni-${todayStr}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
