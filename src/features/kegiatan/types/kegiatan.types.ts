import { KategoriKonten } from "@prisma/client";

export interface CmsKegiatanDTO {
  id_kegiatan: number;
  kategori: KategoriKonten;
  judul_kegiatan: string;
  slug: string;
  isi_berita: string;
  foto_banner: string | null;
  tanggal_pelaksanaan: string; // YYYY-MM-DD
  created_at: string;
  updated_at: string;
}

export interface KegiatanActionResponse<T = void> {
  success: boolean;
  message: string;
  data?: T;
}
