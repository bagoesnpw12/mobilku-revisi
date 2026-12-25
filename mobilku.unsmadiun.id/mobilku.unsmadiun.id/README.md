# Mobilku UNS Madiun — Smart Vehicle Monitoring & Official Car Reservation System
## Universitas Sebelas Maret (UNS) Kampus Caruban / Madiun

[![Laravel 13](https://img.shields.io/badge/Backend-Laravel%2012%2F13%20(PHP%208.3)-FF2D20?style=flat&logo=laravel)](https://laravel.com/)
[![Inertia.js](https://img.shields.io/badge/Frontend-Inertia.js%20(React%2019)-9553E9?style=flat&logo=inertia)](https://inertiajs.com/)
[![Vite 8](https://img.shields.io/badge/Bundler-Vite%208%20%2B%20Tailwind%204-646CFF?style=flat&logo=vite)](https://vitejs.dev/)
[![MySQL 8](https://img.shields.io/badge/Database-MySQL%208.4%20InnoDB-4479A1?style=flat&logo=mysql)](https://mysql.com/)
[![Design System](https://img.shields.io/badge/Design%20System-UNS%20Executive%20Navy%20%26%20Blue-1E40AF?style=flat)](https://unsmadiun.id/)

---

## 1. 🏢 Ringkasan Eksekutif & Arsitektur Sistem

**Mobilku UNS Madiun** merupakan sistem informasi terpadu pemantauan operasional kendaraan dinas, pelacakan ketersediaan armada mobil kampus, serta digitalisasi alur permohonan peminjaman mobil dinas untuk tugas kedinasan, penelitian, pengabdian masyarakat, dan kegiatan operasional akademik di lingkungan **Universitas Sebelas Maret (UNS) Kampus Caruban - Madiun**.

Sistem dibangun menggunakan arsitektur modern **Monolithic Single-Page App (SPA) via Inertia.js**:
- **Frontend Layer**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Radix UI Primitives, TanStack Query v5, Formik + Yup, SweetAlert2, dan Sonner. Mengusung antarmuka **Executive Single-Layer** yang bersih, berwibawa, dan bebas dari *AI slop*.
- **Backend & API Layer**: Laravel 12/13 (PHP 8.2 / 8.3) RESTful & Inertia Controllers dengan proteksi otorisasi berbasis *Role & Privilege Gates*, validasi berkas dokumen ketat, serta transaksi database ACID.
- **Identitas Visual Resmi**: Menggunakan palet resmi **Putih Bersih** (`#FFFFFF` / `#F8FAFC`), **Biru UNS** (`#1E40AF` / `#2F73F2`), **Biru Gelap** (`#102D47` / `#081738`), dan **Kuning Gold / Amber** (`#F59E0B` / `#FACC15`) untuk status verifikasi dan aksen utama.

```mermaid
graph TD
    User([Dosen / Tendik / Tamu / Publik]) -->|Mengakses Landing Page| Landing[Landing Page Infografis 10 Peminjaman Terkini]
    User -->|Login Akun| Auth[Autentikasi Internal & SSO Super App UNS]
    
    subgraph Dashboard Terintegrasi
        Auth --> MainNav[Main Menu Navigasi Utama]
        MainNav --> Dash[1. Dashboard Executive Overview]
        MainNav --> Pinjam[2. Pinjam Mobil Dinas]
        MainNav --> Users[3. Data Master Users]
        MainNav --> Roles[4. Data Role & Hak Akses]
        MainNav --> Config[5. Pengaturan Aplikasi & Hero]
    end

    subgraph Backend Core
        Pinjam --> Controller[PinjamMobilController API]
        Controller --> Gate{Otorisasi Role & Gate}
        Gate --> MySQL[(MySQL 8 Database unsmadiun_id_02)]
    end

    subgraph Alur Verifikasi Peminjaman Mobil
        Pinjam --> Ajukan[1. Pengajuan + Upload Usulan Surat Tugas]
        Ajukan --> BMN[2. Verifikasi BMN / Verifikator Pimpinan]
        BMN --> Terbit[3. Penerbitan Surat Tugas Resmi & Penugasan Driver]
        Terbit --> Live[4. Status Live 'On The Way' Pada Hari H]
        Live --> Done[5. Tugas Selesai / Completed]
    end
```

---

## 2. 👥 Matriks Hak Akses & Role Permissions Resmi (Database Verified)

Berdasarkan skema dan seed data resmi pada database `unsmadiun_id_02`:

| # | Nama Role | Kode Role Database | Permissions Terdaftar (JSON Array) | Wewenang & Deskripsi Hak Akses |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Administrator (Super Admin)** | `admin` | `pinjam_mobil_*`, `user_*`, `role_*`, `pengaturan` (Semua Akses) | Memiliki wewenang penuh atas seluruh master data, sinkronisasi SSO user, manajemen role, verifikasi status, dan kustomisasi landing page. |
| **2** | **Dosen UNS Madiun** | `dosen` | `["pinjam_mobil_specific_user", "pinjam_mobil_add", "pinjam_mobil_update"]` | Mengajukan permohonan peminjaman mobil dinas untuk kegiatan dosen, mengunggah draft usulan surat tugas, dan mengedit data permohonan pribadi. |
| **3** | **Tenaga Kependidikan** | `Tendik` | `["pinjam_mobil_add", "pinjam_mobil_specific_user", "pinjam_mobil_update_status"]` | Mengajukan peminjaman operasional kantor/tendik dan memiliki akses mengubah status permohonan (*update status*). |
| **4** | **Peminjam Mobil Umum** | `peminjam` | `["pinjam_mobil_specific_user", "pinjam_mobil_add", "pinjam_mobil_delete"]` | Mengajukan permohonan peminjaman kendaraan dan menghapus riwayat permohonan pribadi jika dibatalkan. |

---

## 3. 🗄️ Struktur Tabel & Skema Database (`unsmadiun_id_02`)

Database sistem menggunakan engine MySQL/MariaDB InnoDB berstandar UTF-8 Unicode:

```text
unsmadiun_id_02
├── 📄 users                 # Data Akun Pengguna Terintegrasi SSO (master_user_id, name, username, role, email, status)
├── 📄 roles                 # Master Data Jabatan & Hak Akses (role, nama_role, keterangan, permissions [JSON])
├── 📄 pinjam_mobils         # Transaksi Peminjaman Mobil (user_id, tgl_pinjam, jam_mulai, jam_selesai, kegiatan, sumber_dana_kegiatan, usulan_surat_tugas, surat_tugas, status)
├── 📄 pengaturans           # Pengaturan Aplikasi (type [unique]: logo_url, hero_title, hero_image_url)
├── 📄 privileges            # Definisi Master Hak Akses / Permissions Sistem
├── 📄 sessions              # Manajemen Sesi Pengguna Aktif (id, user_id, ip_address, payload, last_activity)
├── 📄 jobs & failed_jobs    # Antrean Latar Belakang & Pemrosesan Tugas
└── 📄 cache & cache_locks   # Caching Performa Aplikasi
```

---

## 4. 📝 Spesifikasi Form Input Pinjam Mobil Dinas (Standar SOP Kampus)

Sesuai standar operasional peminjaman kendaraan dinas, formulir input (`/dashboard/pinjam_mobils`) memuat **8 poin inputan presisi**:

| # | Komponen Input | Field Database | Tipe Data & Komponen UI | Sumber Data / Validasi | Sifat |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Peminjam** | `user_id` | Dropdown Selector | Relasi ke tabel `users` *(Terkunci otomatis ke akun login bagi dosen/tendik)* | **Wajib** |
| **2** | **Tanggal Peminjaman** | `tgl_pinjam` | DatePicker Kalender | Format ISO `YYYY-MM-DD` | **Wajib** |
| **3** | **Jam Operasional** | `jam_mulai` & `jam_selesai` | Input Time Range | Format 24 Jam `HH:mm` (Contoh: `08:00` s.d. `16:00`) | **Wajib** |
| **4** | **Kegiatan / Keperluan** | `kegiatan` | Textarea Manual | Deskripsi agenda dinas luar, tujuan perjalanan, dan peserta | **Wajib** |
| **5** | **Sumber Dana Kegiatan** | `sumber_dana_kegiatan` | Dropdown Opsi Presisi | • `dana_sireva` (Dana Sireva)<br>• `dana_hibah` (Dana Hibah)<br>• `dana_program_studi` (Dana Program Studi) | **Wajib** |
| **6** | **Usulan Surat Tugas** | `usulan_surat_tugas` | File Upload Widget | Berkas PDF / DOCX dokumen draft permohonan | **Wajib** |
| **7** | **Surat Tugas Resmi** | `surat_tugas` | File Upload Widget | Berkas PDF / DOCX Surat Tugas / SK yang telah disahkan pimpinan | Opsional (Saat Approve) |
| **8** | **Status Persetujuan** | `status` | Action Menu / Dropdown | • `pending` (Menunggu Verifikasi)<br>• `approved` (Disetujui / Terjadwal)<br>• `rejected` (Ditolak) | Default `pending` |

---

## 5. 🧭 Restrukturisasi Navigasi Main Menu Utama

Struktur menu navigasi sidebar (`app-sidebar.tsx`) dirancang efisien, cepat, dan mudah diakses:

```text
├── 📊 Main Menu Utama
│   ├── [1] Dashboard (/dashboard)                     -> Pusat Executive Overview & Notifikasi
│   └── [2] Pinjam Mobil (/dashboard/pinjam_mobils)    -> Menu Mandiri Pengajuan & Verifikasi Kendaraan
│
└── ⚙️ Master Data & Pengaturan (Khusus Admin / Koordinator)
    ├── Data Users (/dashboard/users)                  -> Sinkronisasi & Manajemen Akun Pegawai
    ├── Data Role/Jabatan (/dashboard/roles)           -> Konfigurasi Hak Akses & Permissions
    └── Pengaturan (/dashboard/pengaturans)            -> Kustomisasi Banner Hero, Judul, & Logo
```

---

## 6. 🚫 Standar Desain Resmi & Larangan Strict Anti-AI Slop

Untuk menjaga estetika berwibawa institusi pendidikan tinggi Universitas Sebelas Maret:

1. ❌ **DILARANG MENGGUNAKAN BADGE KAPSUL BERLEBIHAN (`rounded-full` / Pill Overload)**:
   - Dilarang menempatkan pill tag melayang berulang pada judul banner atau tabel utama.
   - Judul utama (`<h1>`, `<h2>`) harus berdiri tegas, bersih, dan berwibawa (*Clear Headline Hierarchy*).
2. ❌ **DILARANG MENGGUNAKAN FONT MONOSPACE PADA TEKS BIASA / LABEL UI**:
   - Monospace font hanya untuk format kode teknis, bukan untuk badge nama status, nama driver, atau teks antarmuka publik. Wajib gunakan **`Instrument Sans`**, **`Montserrat`**, atau **`Inter`**.
3. ❌ **DILARANG MENGGUNAKAN DISTORSI ZOOM HOVER (`group-hover:scale-110`)**:
   - Efek interaksi dibatasi pada transisi border halus (`border-blue-500`) atau elevasi bayangan halus (*Subtle Shadow Lift*).
4. ❌ **DILARANG MENGGUNAKAN KONTAINER BERTUMPUK (Card-in-Card AI Cliché)**:
   - Setiap kartu data adalah *single-layer executive card* dengan garis batas presisi 1px (`border-slate-200` atau `border-gray-200`).

---

## 7. 🎨 Tipografi & Palet Warna Resmi

| Elemen Desain | Standar Token | Nilai Hex / Class | Kegunaan |
| :--- | :--- | :--- | :--- |
| **Background Utama** | Clean White & Soft Slate | `#FFFFFF` / `#F5F9FF` | Kanvas dasar seluruh halaman publik dan dashboard. |
| **Warna Primer** | UNS Royal Blue | `#2F73F2` / `#1E40AF` | Tombol aksi utama, navbar aktif, header modal, tombol Pinjam Mobil. |
| **Warna Dark Canvas** | UNS Dark Midnight | `#102D47` / `#081738` | Teks judul utama (`text-darkblue`), footer, dan kontras dark. |
| **Status Live (OTW)** | Emerald Green | `#059669` / `#10B981` | Indikator mobil sedang dalam perjalanan dinas aktif (*Live Jam Sekarang*). |
| **Status Booked** | Ocean Blue | `#2563EB` / `#3B82F6` | Status permohonan disetujui & terjadwal. |
| **Status Pending** | Crimson Red / Amber | `#DC2626` / `#F59E0B` | Status menunggu verifikasi pimpinan. |
| **Status Completed** | Warm Orange | `#EA580C` / `#F97316` | Status perjalanan dinas telah selesai. |
| **Tipografi Judul** | `Montserrat` / `Instrument Sans` | Bold (700), ExtraBold (800) | Judul landing page, header section, nama peminjam, modal title. |
| **Tipografi Konten** | `Inter` / `Plus Jakarta Sans` | Regular (400), Medium (500) | Teks isi tabel, label form input, opsi dropdown, keterangan agenda. |

---

## 8. 📂 Struktur Direktori Proyek

```text
mobilku.unsmadiun.id/
├── mobilku.unsmadiun.id/
│   ├── images/
│   │   ├── banner/                     # SVG Patterns (pattern1.svg, pattern2.svg)
│   │   └── logo/                       # Aset logo UNS Madiun
│   ├── laravel/
│   │   ├── app/
│   │   │   ├── Http/Controllers/
│   │   │   │   ├── Api/                # RESTful JSON Controllers (PinjamMobil, User, Role, File)
│   │   │   │   ├── AuthController.php  # Autentikasi Login & SSO Super App
│   │   │   │   ├── DashboardController.php # Inertia Dashboard Handlers
│   │   │   │   └── LandingController.php   # Landing Page Handler + Dynamic Booking Lifecycle
│   │   │   ├── Models/                 # Eloquent Models (User, RoleModel, PinjamMobilModel, PengaturanModel)
│   │   │   └── Repositories/           # Data Access Layer (UserRepo, PinjamMobilRepo, PengaturanRepo)
│   │   ├── database/
│   │   │   ├── migrations/             # 12 Migrasi Database MySQL
│   │   │   └── seeders/                # Seeders (PrivilegeSeeder, PengaturanSeeder, DatabaseSeeder)
│   │   ├── resources/
│   │   │   ├── css/                    # Tailwind CSS (app.css, landing.css)
│   │   │   ├── js/                     # Frontend React 19 (Inertia.js)
│   │   │   │   ├── components/         # Reusable UI (AppSidebar, Modal, DatePicker, SelectForm, TablePagination)
│   │   │   │   ├── configs/            # Axios API Endpoints & TanStack QueryClient
│   │   │   │   └── pages/              # Inertia View Pages
│   │   │   │       ├── auth/login.tsx  # Form Login Administrator & SSO
│   │   │   │       ├── dashboard/dashboard/ # Executive Welcome & Analytics Overview
│   │   │   │       ├── dashboard/pinjam_mobil/ # Form & Tabel Peminjaman Mobil Lengkap
│   │   │   │       ├── dashboard/user/ # Manajemen Data Pengguna
│   │   │   │       ├── dashboard/role/ # Manajemen Role & Hak Akses
│   │   │   │       └── dashboard/pengaturan/ # Konfigurasi Logo & Banner Hero
│   │   │   └── views/
│   │   │       ├── app.blade.php       # Template Root Inertia App
│   │   │       └── landing.blade.php   # Landing Page Infografis 10 Peminjaman Terkini
│   │   ├── public/                     # Web Server Entry Point (index.php, build assets)
│   │   └── routes/
│   │       ├── web.php                 # Inertia Page Routes & Landing
│   │       ├── dashboard.php           # Dashboard Inertia Handlers
│   │       └── api.php                 # RESTful JSON Endpoints
│   ├── build/                          # Static Production Assets (Compiled Vite Chunks)
│   ├── index.php                       # Entry Point Production aaPanel
│   ├── README.md                       # Master Dokumen Spesifikasi Sistem
│   ├── DESIGN_SYSTEM_GUIDE.md          # Master Visual & UI Specification
│   ├── PRD.md                          # Product Requirements Document
│   ├── TECH_STACK.md                   # Technology Stack Specification
│   ├── ROADMAP.md                      # Development Roadmap & Task Milestones
│   ├── AGENT_GUIDELINES.md             # Agent Guidelines & Coding Instructions
│   └── SECURITY_GUIDE.md               # Panduan Keamanan Sistem & Hardening Server
```

---

## 9. 🚀 Panduan Menjalankan Sistem Lokal

### Prasyarat Environment:
- PHP $\ge$ 8.2 / 8.3 (Laragon / XAMPP / Native PHP)
- MySQL $\ge$ 8.0 / 8.4 (Port 3306) — Import database `unsmadiun_id_02`
- Node.js $\ge$ 20.x & npm 10.x / yarn / pnpm

### Langkah Menjalankan:
```bash
# 1. Jalankan Service MySQL (Port 3306)
# Pastikan database `unsmadiun_id_02` sudah dibuat dan diimport dari unsmadiun_id_02_*.sql.

# 2. Masuk ke direktori laravel
cd mobilku.unsmadiun.id/mobilku.unsmadiun.id/laravel

# 3. Jalankan Server Lokal Laravel (PHP 8.3)
php artisan serve --port=8000

# 4. Di terminal terpisah, jalankan Vite Frontend Dev Server
npm run dev
```

### Akses Sistem:
- 🌐 **Landing Page Publik**: [http://127.0.0.1:8000](http://127.0.0.1:8000)
- 🔑 **Login Administrator / SSO**: [http://127.0.0.1:8000/login](http://127.0.0.1:8000/login)
  - **Username**: `admin_test` *(atau `superadmin` / akun SSO terdaftar)*
  - **Password**: `admin` *(atau sesuai akun database)*

---

© 2026 Universitas Sebelas Maret (UNS) Kampus Madiun. All Rights Reserved.
