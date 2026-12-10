# Panduan Arsitektur Teknologi & Deployment Server Sendiri — Qatalog Kebaya Padang

Dokumen ini menjadi pegangan teknis sekaligus bahan jawaban untuk menjelaskan **stack teknologi (Frontend & Backend)**, **arsitektur database**, serta **alur deployment ke server sendiri + domain resmi** (tanpa bergantung pada Vercel) untuk website **Qatalog Kebaya Padang**.

---

## 1. Ringkasan Cepat (Cheat Sheet Jawaban)

| Komponen | Fase Prototype / Demo (Sekarang) | Fase Production (Server Sendiri + Domain) |
| :--- | :--- | :--- |
| **Frontend** | **React 19 + Vite 8 + Tailwind CSS v4** | **Tetap sama** (React 19 + Vite 8 + Tailwind CSS v4), di-build jadi file statis (`dist/`) |
| **Backend (API)** | Belum pakai server backend (simulasi `localStorage`) | **Node.js (Express.js / Fastify)** — *atau* **Laravel (PHP)** jika tim internal lebih kuat di PHP |
| **Database** | Browser `localStorage` (sementara untuk demo) | **PostgreSQL** atau **MySQL / MariaDB** (relasional, aman, mudah backup) |
| **Penyimpanan Foto** | Folder statis `public/images/` | Folder upload di server VPS (`/var/www/uploads`) + kompresi WebP, atau **Object Storage** (Cloudflare R2 / MinIO / S3) |
| **Web Server & SSL** | Vercel (sementara untuk link preview cepat) | **VPS Linux (Ubuntu 22.04/24.04) + Nginx Reverse Proxy + SSL HTTPS gratis (Let's Encrypt / Certbot)** |
| **Process Manager** | — | **PM2** (atau **Docker Compose**) agar backend aktif 24/7 & auto-restart |
| **Domain** | Subdomain `*.vercel.app` | Domain resmi milik mitra (contoh: `qatalogkebayapadang.com` / `.id`) |

---

## 2. Penjelasan Teknologi Frontend (Sudah Terbangun)

Frontend yang digunakan saat ini sudah siap pakai untuk production — **tidak perlu dibangun ulang** saat pindah dari Vercel ke server sendiri:

- **React 19 (`react` & `react-dom` v19.3):** Library antarmuka modern berbasis komponen (*component-based*) yang cepat, ringan, dan **modular** (mudah ditambah fitur baru di masa depan seperti kalender booking atau verifikasi DP tanpa bongkar ulang).
- **Vite 8 (`vite` v8.3):** Build tool generasi terbaru yang menghasilkan bundle production sangat kecil dan cepat dimuat di HP (penting agar pengunjung dari iklan **Meta Ads** tidak menunggu lama).
- **Tailwind CSS v4 (`tailwindcss` v4.3):** Framework styling utility-first yang membuat tampilan 100% responsif (*mobile-first*) untuk HP, tablet, dan desktop.
- **Lucide React (`lucide-react`):** Ikon vektor ringan (SVG) agar tampilan tetap tajam di layar retina tanpa memberatkan loading halaman.
- **Oxlint:** Linter otomatis untuk menjaga kode tetap bersih (*clean code*) dan bebas bug sintaks.

> **Keunggulan saat pindah ke server sendiri:** Hasil build frontend (`npm run build`) hanyalah sekumpulan file statis ringan (`index.html`, CSS, JS, dan gambar) di folder `dist/`. Server hanya perlu menyajikannya lewat **Nginx** sehingga sangat hemat RAM/CPU dan mampu menangani ribuan klik iklan Meta Ads sekaligus.

---

## 3. Penjelasan Teknologi Backend & Database (Untuk Production)

Saat masih tahap demo di Vercel, data katalog, laporan keuangan, dan pengaturan masih disimpan di `localStorage` browser agar cepat dipreview tanpa biaya server.

Ketika masuk tahap **Production di server sendiri**, kita tambahkan **Backend REST API + Database** agar data tersimpan terpusat di server (bisa diakses dari HP/laptop admin mana saja dan langsung tampil real-time ke semua pengunjung):

### Rekomendasi Stack Backend

#### Opsi Utama (Disarankan — 1 Bahasa JavaScript Full-Stack)
- **Runtime & Framework:** **Node.js + Express.js** *(atau Fastify / NestJS)*
- **ORM / Query:** **Prisma ORM** (aman dari SQL Injection & migrasi tabel rapi)
- **Database:** **PostgreSQL** atau **MySQL / MariaDB**
- **Keamanan Login Admin:** **JWT (JSON Web Token)** + password di-hash dengan **bcrypt**
- **Upload Multi-Foto Kebaya:** **Multer + Sharp** (otomatis resize & kompres foto ke format WebP agar katalog tetap ngebut di HP)

#### Opsi Alternatif (Jika Server / Tim Internal Berbasis PHP)
- **Framework:** **Laravel (REST API)** + **Laravel Sanctum** (Auth) + **MySQL**
- Cocok jika PT Flash Tech Indonesia sudah punya server/hosting PHP atau standar internal Laravel. Frontend React tetap tinggal memanggil endpoint API dari Laravel tanpa ubah desain UI.

### Daftar Modul API yang Dibutuhkan (Ringkas Sesuai Scope Mitra)
Karena scope fitur saat ini ringkas, backend hanya membutuhkan **4 kelompok endpoint inti**:
1. **Auth Admin (`/api/auth/login`, `/api/auth/me`)** — Login admin aman dengan sesi terenkripsi.
2. **Katalog Kebaya (`/api/kebayas`)** — `GET` publik untuk web luar, serta `POST / PUT / DELETE` + upload multi-foto khusus admin.
3. **Laporan Keuangan Bulanan (`/api/finance`)** — Khusus admin untuk mencatat pemasukan sewa/jahit, pengeluaran operasional, dan filter rekap bulanan.
4. **Pengaturan Studio & WA (`/api/settings`)** — `GET` publik untuk info alamat, jam buka, nomor WA Admin 1 & 2, aturan sewa 3 hari, dan syarat ketentuan; `PUT` khusus admin.

---

## 4. Arsitektur & Alur Deployment di Server Sendiri + Domain

Berikut gambaran alur kerja sistem ketika sudah online menggunakan **Server Sendiri (VPS)** dan **Domain Resmi**:

```mermaid
flowchart LR
    U["Pengunjung HP / Iklan Meta Ads"] --> D["Domain Resmi\n(qatalogkebayapadang.com)"]
    D --> DNS["DNS A Record\n(Mengarah ke IP VPS)"]
    DNS --> NG["Nginx Web Server\n+ SSL HTTPS (Let's Encrypt)"]
    NG -- "Halaman Web (/)" --> FE["Frontend Static Build\n(React + Vite dist/)"]
    NG -- "Request Data (/api/*)" --> BE["Backend REST API\n(Node.js / Laravel via PM2)"]
    BE --> DB[("Database\nPostgreSQL / MySQL")]
    BE --> ST["Storage Foto Kebaya\n(VPS Uploads / Object Storage)"]
```

### Langkah-Langkah Deployment (Dari Awal Sampai Live)

1. **Siapkan Domain & Server (VPS):**
   - Beli domain resmi (misalnya `qatalogkebayapadang.com` atau `.id`).
   - Gunakan server VPS Linux (**Ubuntu 22.04 / 24.04 LTS**) milik PT Flash Tech Indonesia atau sewa VPS khusus klien.
   - Arahkan **DNS `A Record`** domain (`@` dan `www`) ke **IP Publik VPS**.
2. **Setup Lingkungan Server:**
   - Install **Nginx** (web server & reverse proxy), **Node.js LTS** (atau PHP/Composer jika Laravel), **PostgreSQL/MySQL**, dan **PM2** (agar aplikasi backend selalu hidup di background).
3. **Deploy Backend & Database:**
   - Clone repository backend ke VPS, konfigurasi file `.env` (koneksi database, secret JWT, URL domain).
   - Jalankan migrasi tabel database dan jalankan server backend menggunakan `pm2 start` (berjalan di port lokal, misal `localhost:4000`).
4. **Build & Deploy Frontend:**
   - Pull kode frontend terbaru dari GitHub, set `VITE_API_URL=https://domainmitra.com/api`, lalu jalankan `npm run build`.
   - Arahkan root Nginx ke folder `dist/` hasil build React.
5. **Konfigurasi Nginx Reverse Proxy & Routing SPA:**
   - Request ke `/` diarahkan ke file statis React (`try_files $uri /index.html;` agar link produk seperti `?kebaya=JBQ-01` berjalan mulus).
   - Request ke `/api/` diteruskan (`proxy_pass`) ke backend di `localhost:4000`.
   - Request ke `/uploads/` menyajikan foto kebaya dengan cache browser yang cepat.
6. **Pasang SSL HTTPS Gratis & Otomatis:**
   - Jalankan **Certbot (Let's Encrypt)** agar website otomatis berjalan di `https://` (gembok aman, wajib untuk syarat iklan **Meta Ads** & kepercayaan pelanggan).
7. **Backup Otomatis:**
   - Jadwalkan *cron job* backup database harian (misal `pg_dump` / `mysqldump`) agar data katalog & laporan keuangan mitra selalu aman.

### Estimasi Spesifikasi Server Minimal (Hemat & Lancar untuk Meta Ads)
- **CPU:** 1 – 2 vCPU
- **RAM:** 2 GB RAM
- **Storage:** 40 GB SSD / NVMe (sangat cukup untuk ratusan koleksi kebaya multi-foto terkompresi WebP)
- **OS:** Ubuntu 22.04 / 24.04 LTS

---

## 5. Cara Menjawab Jika Ditanya (Skrip Siap Pakai)

### A. Jawaban Versi Singkat & Non-Teknis (Untuk Mitra / Klien)
> *"Untuk versi demo sekarang memang kami taruh sementara di Vercel supaya Kakak bisa langsung cek tampilannya lewat HP dengan cepat.*
>
> *Nanti saat sudah deal dan siap online resmi, website-nya akan kami pindahkan ke **server sendiri menggunakan domain resmi Kakak** (misalnya `qatalogkebayapadang.com`) lengkap dengan keamanan **HTTPS (gembok aman)** supaya siap dipakai untuk iklan Meta Ads.*
>
> *Tampilannya tetap memakai **React** yang super ringan di HP, lalu di belakangnya kami hubungkan ke **server backend & database khusus** supaya setiap kali Kakak tambah foto kebaya, ubah harga, atau catat laporan keuangan bulanan dari HP/laptop mana pun, datanya langsung tersimpan aman di server dan otomatis terupdate di website."*

### B. Jawaban Versi Teknis (Untuk Tim IT / Atasan / Presentasi Teknis)
> *"Di sisi **Frontend**, kita menggunakan **React 19 + Vite 8 + Tailwind CSS v4** yang di-build menjadi static assets (`dist/`), sehingga saat migrasi dari Vercel ke server sendiri tidak perlu rewrite UI sama sekali—cukup di-serve lewat **Nginx**.*
>
> *Untuk **Backend** di server sendiri (VPS Ubuntu), kita menggunakan **Node.js (Express.js) + Prisma ORM** (atau opsi **Laravel** jika mengikuti standar PHP internal) dengan database **PostgreSQL / MySQL** untuk menyimpan data katalog multi-foto, laporan keuangan bulanan, pengaturan studio, serta autentikasi admin berbasis **JWT**.*
>
> *Deployment-nya menggunakan **Nginx Reverse Proxy** (melayani static frontend di `/` dan mem-proxy `/api` ke service backend yang dikelola **PM2 / Docker**), diarahkan dari **DNS A Record domain resmi**, dan diamankan dengan **SSL Let's Encrypt (Certbot)** serta backup database otomatis. Arsitekturnya sudah modular, jadi kalau nanti klien mau upgrade fitur booking kalender atau payment gateway, tinggal tambah endpoint & tabel baru tanpa bangun ulang."*
