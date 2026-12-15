# Portal Persandian Starter-Kit

**Portal Persandian Starter-Kit** adalah sistem informasi berbasis web yang dirancang sebagai pusat orientasi (*onboarding*), repositori regulasi, dan referensi penugasan bagi mahasiswa/peserta magang baru di **Bidang Persandian dan Keamanan Informasi, Dinas Komunikasi dan Informatika Provinsi Jawa Timur**.

Portal ini menghimpun informasi profil instansi, tugas dan layanan bidang, rujukan resmi Jatim-CSIRT, daftar regulasi hukum keamanan siber, panduan jadwal & dokumen magang, serta berita/prestasi bidang dalam bentuk **majalah digital interaktif (*3D page-flip*)**. Seluruh konten dinamis dapat diperbarui oleh pengelola melalui **Panel Admin (CMS)** tanpa mengubah kode program.

---

## Teknologi yang Digunakan

| Lapisan | Teknologi |
| :--- | :--- |
| **Backend** | PHP 8.2+, Laravel 12 |
| **Frontend** | React 19, TypeScript 5.7, Inertia.js v2 |
| **Styling & Bundler** | Tailwind CSS v4, Vite 6, Lucide React, Radix UI |
| **Basis Data & Storage** | PostgreSQL (Supabase) atau SQLite, Supabase Storage (unggah logo) |
| **Pengujian** | Pest v3 (PHPUnit) |

---

## Prasyarat Sistem

Pastikan perangkat Anda telah terpasang:
- **PHP >= 8.2** beserta ekstensi standar Laravel (`pdo_sqlite` / `pdo_pgsql`, `mbstring`, `openssl`, `fileinfo`, `curl`)
- **Composer**
- **Node.js >= 20** & **NPM**

---

## Tata Cara Instalasi & Menjalankan Proyek

### 1. Clone Repositori & Masuk ke Folder Proyek
```bash
git clone https://github.com/sutantiyarp/Persandian-intern-starterkit.git
cd Persandian-intern-starterkit
```

### 2. Instal Dependensi Backend & Frontend
```bash
composer install
npm install
```

### 3. Konfigurasi Environment (`.env`)
Salin file contoh `.env.example` menjadi `.env`, lalu buat kunci aplikasi:
```bash
cp .env.example .env
php artisan key:generate
```

Atur konfigurasi di dalam `.env`:
- **Mode Lokal Cepat (SQLite — Default):**
  Pastikan file `database/database.sqlite` ada, lalu biarkan `DB_CONNECTION=sqlite`.
- **Mode Supabase (PostgreSQL + Storage):**
  Ubah koneksi database ke PostgreSQL dan isi kredensial Supabase Anda:
  ```env
  DB_CONNECTION=pgsql
  DB_HOST=<host-supabase-anda>
  DB_PORT=5432
  DB_DATABASE=postgres
  DB_USERNAME=<username-supabase-anda>
  DB_PASSWORD=<password-supabase-anda>

  SUPABASE_URL=https://<project-ref>.supabase.co
  SUPABASE_SERVICE_ROLE_KEY=<service-role-key-anda>
  SUPABASE_STORAGE_BUCKET=portal-assets
  ```
  > **Penting:** Jangan pernah meng-commit atau membagikan file `.env` ke repositori publik.

### 4. Migrasi & Pengisian Data Awal (Seeder)
Jalankan migrasi tabel dan seeder awal:
```bash
php artisan migrate
php artisan db:seed --class=RegulationSeeder
php artisan db:seed --class=SettingSeeder
```
*(Opsional: untuk membuat akun admin pertama melalui tinker atau `DatabaseSeeder`)*:
```bash
php artisan tinker --execute "App\Models\User::firstOrCreate(['email' => 'admin@example.com'], ['name' => 'Admin Portal', 'password' => 'password123']);"
```

### 5. Menjalankan Server Pengembangan
Jalankan seluruh layanan sekaligus (Laravel server, queue, log, dan Vite dev server):
```bash
composer run dev
```
Atau jalankan secara terpisah di dua terminal:
```bash
# Terminal 1 (Backend Laravel)
php artisan serve

# Terminal 2 (Frontend Vite)
npm run dev
```
Untuk *build* produksi aset frontend:
```bash
npm run build
```

Buka aplikasi melalui browser di **`http://127.0.0.1:8000`**.

---

## Panduan Penggunaan Halaman Publik (User)

Halaman publik dapat diakses langsung oleh pengunjung dan peserta magang **tanpa perlu login** melalui alamat utama **`/`**.

### 1. Navigasi Atas (*Navbar*)
- Menampilkan identitas/logo **Portal Persandian Starter-Kit** di sisi kiri.
- Tautan navigasi cepat ke bagian **Profil** (`#profil`), **CSIRT** (`#csirt`), **Regulasi** (`#regulasi`), dan **Prestasi** (`#prestasi`).
- Tombol **`Panduan`** di kanan atas untuk membuka jendela *pop-up* **Jadwal Masuk & Ketentuan Magang**.
- Pada layar ponsel, navigasi otomatis beralih menjadi menu *drawer* responsif.

### 2. Ringkasan Beranda (*Hero Section*)
- Menampilkan judul orientasi portal dan **3 kotak statistik utama** bidang:
  - **3 Tim** — Bidang Kerja Teknis
  - **6 Ekosistem** — Siklus Keamanan Siber
  - **Jumlah Edisi** — *Bedah Ruang Siber* (angkanya dinamis mengikuti pengaturan di Dashboard Admin).

### 3. Profil Diskominfo Jatim (`/#profil`)
- Menyajikan 4 tab informasi kelembagaan: **Pengertian**, **Tugas**, **Struktur**, dan **Bidang** (Bidang Persandian & Keamanan Informasi).
- Tab berganti otomatis setiap **3,5 detik**. Mengklik salah satu tab atau area kartu akan menjeda pergeseran otomatis selama 10 detik agar pengguna dapat membaca dengan leluasa.

### 4. Tugas, Fungsi & Layanan Bidang Persandian
- Menampilkan kartu-kartu informasi (**Fungsi Utama**, **Tugas Pokok**, **Layanan Digital**, atau kartu tambahan dari Admin) beserta catatan dasar hukum (Pergub Jatim No. 72/2023, SK TTIS 2026, dan RFC 2350 JatimProv-CSIRT).

### 5. Informasi Jatim-CSIRT (`/#csirt`)
- Memperkenalkan peran **Tim Tanggap Insiden Siber Provinsi Jawa Timur (Jatim-CSIRT)** beserta 3 pilar layanan utamanya.
- Menyediakan tombol **`Kunjungi Portal Jatim-CSIRT`** yang mengarahkan ke situs resmi `https://csirt.jatimprov.go.id` serta kotak **Hotline Insiden Siber** (email dan telepon).

### 6. Repositori Regulasi SOTK & Kebijakan Keamanan Siber (`/#regulasi`)
- Daftar regulasi ditampilkan dalam bentuk **akordeon interaktif**.
- Klik salah satu judul regulasi untuk membuka detail kategori (*Nasional/Daerah*), informasi ukuran berkas PDF, daftar **Poin Kunci**, dan tombol **Unduh PDF** (dokumen lokal di `public/documents/` maupun tautan HTTPS resmi).

### 7. Majalah Digital Berita & Prestasi (`/#prestasi`)
- Menyajikan dokumentasi berita dan pencapaian Bidang Persandian menyerupai **buku/majalah digital terbuka**:
  - **Desktop:** 2 halaman berdampingan (*spread*) dengan animasi membalik halaman **3D page-flip**.
  - **Ponsel:** 1 halaman per tampilan agar tetap nyaman dibaca.
- **Tata Letak Otomatis:** Postingan dengan 1 foto tampil dalam format **Foto Tunggal**, sedangkan postingan dengan beberapa foto otomatis tampil dalam format **Galeri Geser** dengan tombol navigasi slide.
- Gunakan tombol panah kiri/kanan di bawah buku atau klik tepi kiri/kanan halaman untuk berpindah halaman.

### 8. Pop-up Panduan Magang (Tombol `Panduan`)
- **Jadwal Masuk Diskominfo:** Menampilkan hari dan jam kerja Senin–Jumat, lengkap dengan lencana otomatis **`Hari ini`** (berdasarkan zona waktu `Asia/Jakarta`) dan ikon rumah untuk hari **WFH**.
- **Ketentuan & Panduan Dokumen:** Menampilkan tata tertib magang, aturan format penyusunan dokumen (margin, font, ukuran), serta tautan unduh file acuan (`/documents/file-acuan.docx`).

### 9. Footer
- Memuat identitas portal, deskripsi singkat bidang, **Tautan Cepat**, **Referensi Web** resmi, serta **Layanan Darurat Siber** (email, telepon, dan alamat kantor).

---

## Panduan Penggunaan Halaman Admin (CMS)

Panel Admin digunakan oleh pengelola bidang untuk memperbarui konten portal dan mengelola akun administrator.

### Akses & Autentikasi
- **Masuk (Login):** Buka **`/login`**, lalu masukkan email dan kata sandi akun admin yang terdaftar.
- **Lupa Kata Sandi:** Klik tautan *Lupa kata sandi?* di halaman login (`/forgot-password`) untuk mengirim penanda permintaan bantuan ganti kata sandi. Permintaan akan muncul sebagai indikator merah pada menu **Kelola Pengguna** agar ditindaklanjuti oleh admin lain yang masih aktif.
- **Pengaturan Akun Sendiri:** Klik nama akun di pojok kiri bawah sidebar untuk mengakses **Pengaturan Profil** (`/settings/profile`), **Ubah Kata Sandi** (`/settings/password`), **Tampilan** (`/settings/appearance`), atau **Keluar (*Logout*)**.
- **Lihat Portal Publik:** Klik tautan **`Lihat Portal Publik`** di bagian bawah sidebar untuk membuka halaman utama (`/`) pada tab baru.

### 7 Menu Utama Panel Admin

#### 1. Dashboard (`/admin/dashboard`)
- **Pengatur Edisi Bedah Ruang Siber:** Ubah angka jumlah edisi menggunakan input angka atau tombol panah atas/bawah, lalu klik **`Simpan`**. Perubahan langsung tampil di *Hero Section* halaman publik.
- **Ringkasan Prestasi & Status Database:** Menampilkan total postingan Berita & Prestasi, status koneksi penyimpanan, serta daftar 3 postingan terbaru.

#### 2. Berita & Prestasi (`/admin/achievements`)
- **Mencari & Melihat Daftar:** Menampilkan thumbnail gambar, jumlah foto (*Tunggal* / *Galeri*), ringkasan deskripsi, dan tanggal postingan (diurutkan dari tanggal terbaru).
- **Tambah / Edit Postingan:** Klik **`Tambah Postingan`** atau ikon pensil pada baris yang diinginkan.
  - **Ambil Data IG (Otomatis):** Tempelkan tautan postingan Instagram publik (`https://www.instagram.com/p/...`), lalu klik **`Ambil Data IG`**. Sistem akan mengekstrak foto utama, seluruh slide *carousel* (jika ada), tanggal posting, dan deskripsi yang telah dibersihkan dari tagar.
  - **Input Manual:** Admin juga dapat mengisi langsung kolom *URL Gambar Utama*, *URL Foto / Slide Postingan* (satu URL HTTPS per baris, maksimal 20 foto), *Tanggal Postingan*, dan *Deskripsi*.
  - **Pratinjau Halaman Majalah (*Live Preview*):** Panel kanan modal menampilkan tampilan halaman majalah sesuai ukuran dan tata letak portal publik sebelum disimpan.
- **Hapus Postingan:** Klik ikon tempat sampah dan konfirmasi penghapusan.

#### 3. Regulasi (`/admin/regulations`)
- **Kelola Daftar Regulasi:** Tambah, ubah, cari, atau hapus regulasi yang tampil di bagian `#regulasi`.
- **Deteksi Otomatis Ukuran PDF:** Saat mengetikkan path lokal (`/documents/nama-file.pdf`) atau URL HTTPS dokumen PDF pada kolom *Tautan Dokumen*, sistem otomatis membaca ukuran file dan mengisi kolom *Informasi Dokumen* (misalnya `PDF • 2.1 MB`).
- **Pengaturan Poin & Urutan:** Isi *Poin Penting* (satu poin per baris, maks. 20 butir), atur angka *Urutan Tampil* (angka lebih kecil tampil lebih dahulu), dan centang *Regulasi daerah* untuk membedakan warna lencana.

#### 4. Kelola Pengguna (`/admin/users`)
- **Manajemen Akun Admin:** Tambah akun admin baru, ubah nama/email/kata sandi admin lain, atau hapus akun admin lain.
- **Indikator Permintaan Reset Kata Sandi:** Akun yang mengajukan bantuan lupa kata sandi ditandai titik merah dan spanduk pemberitahuan di bagian atas. Buka **`Edit`** pada akun tersebut, masukkan kata sandi baru dan konfirmasinya, lalu simpan (notifikasi otomatis hilang setelah kata sandi diperbarui).
- **Proteksi Akun Sendiri:** Admin tidak dapat mengedit atau menghapus akunnya sendiri melalui tabel ini; perubahan akun sendiri diarahkan ke menu *Pengaturan Profil*.

#### 5. Panduan Magang (`/admin/internship-guide`)
- **Edit Judul & Jadwal Masuk:** Ubah teks di atas judul (*eyebrow*), judul pop-up, judul jadwal, penanda *Hari ini*, ikon jadwal, serta daftar hari & jam masuk (termasuk opsi centang *Tampilkan ikon WFH*).
- **Tambah & Ubah Bagian Panduan:** Klik **`Tambah Bagian`** (maksimal 12 bagian) dengan pilihan bentuk tampilan **`Tulisan Saja`** (daftar bernomor) atau **`Box-box`** (kartu grid), pilih ikon, isi butir panduan, dan tambahkan tautan unduhan opsional (`/documents/...` atau URL HTTPS).
- **Pratinjau & Reset:** Pantau perubahan secara langsung di panel **Pratinjau Panduan Pengguna** di sisi kanan. Gunakan **`Kembalikan Semula`** untuk membatalkan draf yang belum disimpan, atau **`Simpan Perubahan`** untuk menerapkannya ke portal publik.

#### 6. Tugas, Fungsi & Layanan (`/admin/persandian-services`)
- **Edit Header Section:** Ubah label di atas judul (*badge*), judul section, dan deskripsi dasar hukum.
- **Kelola Kartu Layanan:** Tambah (maks. 12 kartu), edit, atau hapus box layanan. Setiap kartu mendukung judul, subjudul opsional, **12 pilihan ikon**, **8 warna aksen**, daftar butir isi (dengan judul tebal opsional), serta catatan dasar hukum di bagian bawah kartu.
- Dilengkapi **Pratinjau Halaman Pengguna** secara langsung (*real-time*) dan tombol **`Kembalikan Semula`**.

#### 7. Header & Footer (`/admin/portal-layout`)
- **Identitas & Logo Portal:** Ubah nama portal, label samping (*badge*), nama tombol panduan, dan pilih apakah menampilkan logo gambar atau teks.
- **Unggah Logo Gambar:** Pilih file logo berformat **JPG/PNG (maks. 5 MB)** untuk diunggah otomatis ke **Supabase Storage** saat tombol **`Simpan Perubahan`** diklik, atau isi URL gambar HTTPS secara manual.
- **Menu Navigasi & Kontak Footer:** Kelola daftar tautan *Menu Header*, *Tautan Cepat*, dan *Referensi Web* (mendukung anchor seperti `#profil` maupun URL HTTPS, maks. 12 tautan per daftar), deskripsi footer, hak cipta, email, telepon, serta alamat kantor—lengkap dengan **Pratinjau Header & Footer**.

---

## Pengujian Otomatis & Kualitas Kode

Jalankan seluruh rangkaian pengujian otomatis (Pest):
```bash
php artisan test --compact
```

Format kode PHP (Laravel Pint) dan pengecekan frontend:
```bash
vendor/bin/pint --format agent
npm run lint
npm run format:check
```

---

## Struktur Direktori Utama

```text
├── app/
│   ├── Http/Controllers/Admin/   # Controller 7 modul Panel Admin & upload Supabase
│   ├── Http/Middleware/          # HandleInertiaRequests (shared props & fallback logo)
│   ├── Http/Requests/            # Validasi FormRequest & pembatasan keamanan input
│   ├── Models/                   # Achievement, Regulation, Setting, User, dll.
│   └── Services/                 # SupabaseStorageService (signed upload & upload logo)
├── database/
│   ├── migrations/               # Skema tabel database
│   └── seeders/                  # RegulationSeeder, SettingSeeder, DatabaseSeeder
├── public/
│   ├── documents/                # File PDF regulasi & file-acuan.docx
│   └── images/                   # Aset logo lokal & gambar statis portal
├── resources/js/
│   ├── components/               # Komponen halaman publik, majalah digital & modal
│   └── pages/                    # Halaman welcome.tsx, dashboard.tsx & admin/*
├── routes/                       # web.php, auth.php, settings.php
└── tests/                        # Rangkaian feature test otomatis (Pest)
```
