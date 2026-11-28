import { JenisDonasi, StatusKebutuhan } from "@prisma/client";

export interface CmsProfilPantiDTO {
  id_profil: number;
  nama_panti: string;
  sejarah: string;
  visi_misi: string;
  no_rekening_bank: string;
  qr_code_qris: string | null;
  alamat: string;
  email_resmi: string;
  no_wa_resmi: string;
  updated_at: string;
}

export interface CmsStrukturDTO {
  id_struktur: number;
  nama_pengurus: string;
  jabatan: string;
  foto: string | null;
  urutan: number;
}

export interface CmsKebutuhanDTO {
  id_kebutuhan: number;
  nama_kebutuhan: string;
  jenis_kebutuhan: JenisDonasi;
  target_jumlah: number;
  jumlah_terkumpul: number;
  satuan: string;
  status: StatusKebutuhan;
  updated_at: string;
}

export interface CmsActionResponse<T = void> {
  success: boolean;
  message: string;
  data?: T;
}
