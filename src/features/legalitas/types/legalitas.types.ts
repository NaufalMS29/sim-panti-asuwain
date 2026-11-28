export interface DokumenLegalitasDTO {
  id_legalitas: number;
  nama_dokumen: string;
  nomor_dokumen: string;
  penerbit: string;
  tanggal_terbit: string | null; // YYYY-MM-DD
  tanggal_berlaku: string | null; // YYYY-MM-DD
  file_path: string;
  created_at: string;
}

export interface LegalitasActionResponse<T = void> {
  success: boolean;
  message: string;
  data?: T;
}
