# Sistem Informasi Manajemen Panti Asuhan Asuwain

## 1. Ringkasan Proyek

`sim-panti-asuwain` adalah aplikasi web untuk mendukung pengelolaan data dan operasional panti, layanan donasi dan kunjungan, publikasi informasi, serta akses mandiri bagi anak asuh dan donatur.

## 2. Fitur Utama dan Hak Akses

Hak akses ditentukan oleh role dan permission di `src/lib/rbac.ts`, serta diperiksa pada halaman dan aksi server.

| Peran | Cakupan utama |
| --- | --- |
| **Admin** | Akses penuh untuk manajemen akun, data pengurus, anak asuh dan alumni, donatur dan donasi, keuangan, inventaris, kunjungan, kegiatan/berita, CMS panti, dan legalitas. |
| **Pengurus Panti** | Mengelola data operasional sesuai permission yang diberikan, termasuk data anak (buat/ubah), donatur, verifikasi donasi, keuangan, inventaris, kunjungan, kegiatan/berita, CMS, dan legalitas. Halaman **Data Pengurus** (`/dashboard/data-pengurus`) bersifat baca-saja; role ini tidak memiliki `pengurus:manage` atau `users:manage`. |
| **Donatur Tetap / Donatur Tidak Tetap** | Mengajukan dan melihat donasi sendiri (`/dashboard/donasi-saya`), melihat kegiatan/berita, serta mengakses profil sendiri. |
| **Anak Panti (anak asuh)** | Melihat kegiatan/berita, mengakses berkas milik sendiri (`/dashboard/anak` dan `/dashboard/berkas-saya`), serta mengakses profil sendiri. |
| **Publik** | Melihat informasi pada halaman utama, termasuk profil, struktur, kebutuhan, kegiatan, berita, dan informasi donasi; mengajukan kunjungan serta mengecek tiket tanpa perlu masuk ke dashboard. |

Fitur utama juga mencakup autentikasi dengan kredensial dan Google OAuth, registrasi/verifikasi OTP donatur, pengelolaan data anak dan alumni, pencatatan donasi uang/barang, keuangan dan logistik, CMS panti, serta pengajuan dan verifikasi jadwal kunjungan.

Halaman publik berada di `/`. Formulir kunjungan dan pelacak tiket ada pada bagian `#kunjungan` di halaman tersebut; tidak ada halaman tersendiri `/kunjungan`.

## 3. Tech Stack dan Arsitektur

Versi berikut diambil dari `package.json`, kecuali versi MySQL dan Node pada konfigurasi Docker:

- **Aplikasi:** Next.js `16.4.6` dengan App Router dan output standalone; React `19.3.0`; TypeScript `^5`.
- **UI:** Tailwind CSS `4.3.3` dan Lucide React `^1.73.0`.
- **Database:** MySQL `8.4` pada Docker Compose; Prisma ORM dan Prisma Client `^6.19.3`.
- **Autentikasi:** NextAuth/Auth.js `^5.0.0-beta.32`, Google OAuth, dan kredensial.
- **Validasi/email:** Zod `^4.6.7`, Nodemailer `^8.0.11`, dan bcrypt `^6.0.0`.
- **Runtime container:** Node.js 20 (`node:20-bookworm-slim`).

Prisma menghubungkan aplikasi ke MySQL. Skema mencakup akun dan role; data anak, berkas, alumni, dan pengurus; donatur dan donasi; inventaris/logistik; transaksi kas; jadwal kunjungan; serta profil, struktur, kegiatan, kebutuhan, dan dokumen legalitas panti.

File yang memang untuk akses publik dapat disimpan di `public/uploads`. Berkas anak disimpan terpisah di `private-uploads/berkas-anak`, di luar `public/`. Berkas privat dilayani melalui endpoint `/api/berkas-anak/[id_berkas]`, yang memeriksa pemilik anak atau permission staf sebelum mengirimkan berkas.

## 4. Prasyarat Sistem

- Node.js 20 dan npm untuk perintah Prisma, seeder, migrasi berkas, atau mode development lokal.
- Docker Desktop atau Docker Engine dengan Docker Compose v2.
- Koneksi jaringan saat pertama kali mengunduh dependency npm dan image MySQL.

Untuk mode Docker mandiri, tidak diperlukan instalasi MySQL terpisah di host. Service database disediakan oleh Compose.

## 5. Konfigurasi Environment

Salin `.env.example` menjadi `.env`, kemudian ganti seluruh nilai contoh dengan nilai untuk lingkungan Anda. Di PowerShell:

```powershell
Copy-Item .env.example .env
```

Jika `.env` sudah ada, jangan menimpanya; gabungkan variabel yang diperlukan secara manual. Jangan commit `.env`.

| Variabel | Kegunaan |
| --- | --- |
| `MYSQL_DATABASE` | Nama database yang dibuat oleh image MySQL. |
| `MYSQL_USER` | Akun aplikasi MySQL non-root. |
| `MYSQL_PASSWORD` | Password akun aplikasi MySQL. Gunakan karakter URL-safe karena Compose membentuk `DATABASE_URL` container dari nilai ini. |
| `MYSQL_ROOT_PASSWORD` | Password root MySQL; hanya diberikan ke service `db`, bukan ke `web`. |
| `MYSQL_PORT` | Port host yang dipetakan ke MySQL dan hanya diikat ke `127.0.0.1`; contoh bawaan `3307`. |
| `DATABASE_URL` | URL Prisma untuk perintah dari host dan development lokal; diarahkan ke `127.0.0.1` dan port `MYSQL_PORT`. Compose mengatur URL internal `web` ke `db:3306`. |
| `AUTH_SECRET` | Secret Auth.js; wajib untuk service `web`. Gunakan nilai acak yang kuat. |
| `AUTH_URL` | URL dasar aplikasi untuk Auth.js; sesuaikan dengan domain saat deployment. |
| `AUTH_TRUST_HOST` | Pengaturan kepercayaan host Auth.js; contoh dan default Compose adalah `true`. |
| `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` | Kredensial Google OAuth. Isi dengan kredensial proyek Google bila fitur Google OAuth digunakan. |
| `ADMIN_BOOTSTRAP_USERNAME`, `ADMIN_BOOTSTRAP_EMAIL`, `ADMIN_BOOTSTRAP_PASSWORD` | Identitas akun Admin awal yang dibaca seeder. Ketiganya wajib saat menjalankan seeder; password maksimal 72 byte. |
| `SMTP_EMAIL`, `SMTP_APP_PASSWORD` | Kredensial SMTP untuk pengiriman email/OTP. |
| `PANTI_EMAIL` | Alamat email panti untuk notifikasi; layanan kunjungan dapat menggunakan `SMTP_EMAIL` sebagai fallback. |
| `NEXT_PUBLIC_APP_URL` | URL publik aplikasi, digunakan sebagai basis URL layanan yang memerlukannya. |

`MYSQL_PASSWORD` harus aman dan URL-safe (misalnya nilai acak berbasis huruf dan angka) karena nilainya juga digunakan di URL koneksi. File `.env.example` hanya berisi placeholder, bukan kredensial siap produksi.

## 6. Setup Stack Mandiri dengan Docker Compose

Urutan berikut menyiapkan database, schema, data awal, lalu aplikasi web. Jalankan dari root repositori.

1. Salin `.env.example` ke `.env` dan isi placeholder sesuai bagian Environment.
2. Pasang dependency host yang diperlukan Prisma:

   ```bash
   npm ci
   ```

3. Jalankan database:

   ```bash
   docker compose up -d db
   docker compose ps
   ```

   Pastikan status service `db` menunjukkan `healthy`. Database tersedia di host pada `127.0.0.1:3307` secara default; dari jaringan Compose, aplikasi mengakses `db:3306`.

4. Generate Prisma Client, buat schema pada database baru, lalu seed role dan Admin awal:

   ```bash
   npx prisma generate
   npx prisma db push
   npx prisma db seed
   ```

5. Build dan jalankan service web:

   ```bash
   docker compose up -d --build web
   ```

   Service `web` menunggu healthcheck `db` berhasil sebelum dimulai. Buka `http://localhost:3000`.

Perintah operasional container:

```bash
docker compose logs -f web
docker compose down
```

`docker compose down` mempertahankan named volume. Jangan gunakan `docker compose down -v` kecuali memang ingin menghapus data database dan berkas privat.

## 7. Mode Development Lokal

Mode ini menjalankan Next.js di host dan tetap memakai service MySQL Compose. Pastikan `.env` memiliki `DATABASE_URL` host yang mengarah ke `127.0.0.1:${MYSQL_PORT}`.

```bash
npm ci
docker compose up -d db
npx prisma generate
npx prisma db push
npx prisma db seed
npm run dev
```

Server development tersedia di `http://localhost:3000`. Endpoint publik kunjungan tetap berada pada bagian `#kunjungan` di halaman utama.

## 8. Scripts dan Utilitas Operasional

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Menjalankan server Next.js untuk development lokal. |
| `npm run build` | Membuat build produksi Next.js. |
| `npm run start` | Menjalankan build produksi. |
| `npm run lint` | Menjalankan ESLint. |
| `npx prisma generate` | Menghasilkan Prisma Client. |
| `npx prisma db push` | Menyelaraskan schema Prisma ke database development/baru. |
| `npx prisma db seed` | Menjalankan `prisma/seed.ts`. |
| `npm run migrate:private-berkas -- --dry-run` | Memeriksa rencana pemindahan berkas lama tanpa mengubah file. Dry-run juga merupakan mode default. |
| `npm run migrate:private-berkas -- --apply --confirm` | Menerapkan pemindahan setelah konfirmasi eksplisit. |
| `npm run migrate:private-berkas -- --help` | Menampilkan bantuan argumen migrasi. |

Seeder meng-upsert lima role (`Admin`, `Pengurus Panti`, `Anak Panti`, `Donatur Tetap`, `Donatur Tidak Tetap`) dan membuat akun Admin dari variabel `ADMIN_BOOTSTRAP_*`. Jika username Admin sudah ada, seeder memastikan role Admin tanpa mengganti password yang sudah tersimpan. Seeder tidak membuat akun donor uji.

Utilitas `scripts/migrate-private-berkas.mjs` memeriksa berkas legacy di `public/uploads/berkas-anak`. Mode penerapan menyalin ke penyimpanan privat, memverifikasi ukuran dan SHA-256, lalu menghapus sumber hanya setelah salinan lolos verifikasi. Sebelum menerapkan migrasi, backup database dan file, hentikan unggahan, jalankan dry-run, lalu tinjau hasilnya. `--apply` tanpa `--confirm` ditolak.

Path migrasi ditentukan dari working directory: sumber `public/uploads/berkas-anak` dan tujuan `private-uploads/berkas-anak`. Pada deployment Docker, penyimpanan privat berada di named volume; pastikan sumber dan tujuan migrasi benar-benar menunjuk ke data yang dipakai sebelum menjalankan mode penerapan.

## 9. Struktur Direktori Utama

```text
prisma/
  migrations/                 Migrasi database
  schema.prisma               Model dan enum Prisma
  seed.ts                     Seeder role dan Admin bootstrap
scripts/
  migrate-private-berkas.mjs  Utilitas migrasi berkas anak lama
src/
  app/
    (auth)/                   Login, pendaftaran, lupa password
    (dashboard)/dashboard/    Halaman dashboard dan modul peran
    api/                      Auth.js dan endpoint berkas privat
    page.tsx                  Landing page publik
  components/                 Komponen UI dan layout bersama
  features/                   Modul bisnis aplikasi
  lib/                        Prisma, RBAC, dan utilitas bersama
public/
  uploads/                    File yang memang disediakan untuk akses publik
private-uploads/
  berkas-anak/                Penyimpanan runtime berkas anak privat
```

Folder utama dalam `src/features/`: `auth`, `users`, `pengurus`, `anak-panti`, `alumni`, `berkas-anak`, `donasi`, `keuangan`, `inventaris`, `kunjungan`, `kegiatan`, `cms`, `legalitas`, `profil`, dan `landing`.

Dashboard mencakup halaman admin, pengurus, anak, dan donatur serta modul data anak/alumni/pengurus/donatur, donasi, keuangan, inventaris, kunjungan, kegiatan/berita, CMS, legalitas, profil, dan akun pengguna.

## 10. Keamanan dan Persistensi Data

- Simpan secret hanya di `.env`; `.gitignore` mengecualikan file tersebut dan hanya mengizinkan `.env.example` sebagai template. `.dockerignore` juga mengecualikan file environment dari build context.
- Jangan menaruh berkas sensitif anak di `public/`. Akses berkas privat memerlukan sesi dan pemeriksaan kepemilikan atau permission staf.
- Kredensial root MySQL hanya diberikan ke service `db`. Service `web` menerima URL koneksi dengan akun MySQL aplikasi; variabel bootstrap Admin digunakan dari host oleh seeder.
- `mysql_data` menyimpan database dan `private_berkas` menyimpan dokumen anak secara persisten. Keduanya tetap ada setelah container dihentikan dengan `docker compose down`; `docker compose down -v` menghapus volume tersebut.
- `public/uploads` dipasang sebagai bind mount ke folder proyek. Backup folder ini secara terpisah dari named volume database dan penyimpanan privat.
- Port MySQL hanya dipublikasikan ke loopback host, bukan ke seluruh antarmuka jaringan.
