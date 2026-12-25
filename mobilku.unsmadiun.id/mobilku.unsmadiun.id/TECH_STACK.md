# 🛠️ Technology Stack Specification — Mobilku UNS
> **Daftar Pustaka, Versi Bahasa, Framework, dan Infrastruktur Database Resmi**

---

## 1. ⚙️ Backend Core (Laravel Ecosystem)

| Komponen | Spesifikasi & Versi | Deskripsi & Peran |
| :--- | :--- | :--- |
| **Bahasa Pemrograman** | PHP >= 8.2 (PHP 8.3 Ready) | Engine backend utama dengan fitur Typed Properties, Enums, & Match Expressions |
| **Framework Backend** | Laravel 12.x / 13.x | Monolithic robust framework dengan Eloquent ORM, Policy Gates, & Transaction Handling |
| **Adapter SPA** | Inertia.js v2 (PHP Adapter) | Penghubung seamless antara Controller Laravel dan React tanpa REST boilerplate |
| **Database Engine** | MySQL 8.0 / 8.4 (InnoDB) | RDBMS database `unsmadiun_id_02` dengan Foreign Key Constraints & Indexing |
| **Web Server** | Nginx 1.24+ via aaPanel | Reverse proxy, SSL Termination, & Static Asset Handler |
| **Autentikasi & API Token**| Laravel Sanctum v4 | Manajemen token API & otentikasi sesi SPA yang aman |
| **Deep Relation Helper**| Staudenmeir Has-Many-Deep | Helper query relasi multi-level Eloquent ORM |
| **Routing Helper** | Tightenco Ziggy v2 | Generator named-routes Laravel untuk komponen frontend JavaScript/TypeScript |

---

## 2. 💻 Frontend Core (Modern React Ecosystem)

| Komponen | Spesifikasi & Versi | Deskripsi & Peran |
| :--- | :--- | :--- |
| **Framework UI** | React 19.x | Library antarmuka berbasis komponen modern |
| **Type System** | TypeScript 5.x | Static typing untuk menjamin keamanan tipe props, form state, & data model |
| **CSS Framework** | Tailwind CSS v4 | Utility-first styling dengan custom theme token UNS Madiun (`@tailwindcss/vite`) |
| **Bundler & Build Tool** | Vite 6.x / 8.x | Lightning-fast HMR and optimized production asset compiler |
| **Headless UI Primitives** | Radix UI & Headless UI | Komponen aksesibel tanpa style bawaan (Dialog, Dropdown, Tabs, Collapsible, Accordion) |
| **Iconography** | Lucide React Icons & Custom SVG | Ikon vektor modern yang tajam, konsisten, dan responsif |
| **Client State / Async** | TanStack Query v5 & Formik + Yup | Manajemen form permohonan, validasi skema form, mutasi data, dan server state caching |
| **Feedback & Notifications**| Sonner & SweetAlert2 (React Content) | Toast notification interaktif dan modal konfirmasi aksi krusial |
| **Date & Time Utilities** | Date-fns v4 & React Day Picker | Manipulasi tanggal, parsing jam operasional, dan komponen kalender interaktif |
| **File Handling** | React Dropzone & Custom Upload Widget | Penanganan drag-and-drop dan upload berkas usulan surat tugas / SK dinas |

---

## 3. 🔗 Integrasi & Single Sign-On (SSO)
- **SSO Provider:** OAuth2 Provider via UNS Master Data (`unsmadiun.id`).
- **Master Data Synchronization:** Sinkronisasi terpusat data dosen, tenaga kependidikan (tendik), dan staf pemohon kendaraan dinas.
- **Session Management:** Database & File-based session driver dengan masa berlaku 1440 menit (24 jam) terproteksi CSRF token.

---

## 4. 📦 Direktori Kunci Proyek
```text
mobilku.unsmadiun.id/
├── mobilku.unsmadiun.id/
│   ├── build/                          # Vite Production JS/CSS Chunks
│   ├── images/                         # Asset Banner, Pattern, dan Logo
│   ├── index.php                       # Web Entry Point Production
│   ├── storage/                        # Public Storage Symlink (Surat Tugas, Dokumen)
│   └── laravel/                        # Backend & Source Code Core
│       ├── app/
│       │   ├── Http/Controllers/       # Controllers (Auth, Dashboard, Landing, Api)
│       │   ├── Models/                 # Eloquent Models (User, Role, PinjamMobil, Pengaturan)
│       │   └── Repositories/           # Data Access Layer (UserRepo, PinjamMobilRepo, dll)
│       ├── database/
│       │   ├── migrations/             # 12 File Skema Migrasi Database
│       │   └── seeders/                # Seeder Role, Privilege, & Pengaturan Awal
│       ├── resources/
│       │   ├── css/                    # Tailwind CSS (app.css, landing.css)
│       │   ├── js/                     # Frontend React (Pages, Components, Configs)
│       │   └── views/                  # Blade Templates (landing.blade.php, app.blade.php)
│       └── routes/                     # Route Definitions (web.php, api.php, dashboard.php)
├── README.md                           # Master Dokumen Spesifikasi Sistem
├── DESIGN_SYSTEM_GUIDE.md              # Master Visual & UI Specification
├── PRD.md                              # Product Requirements Document
├── TECH_STACK.md                       # Technology Stack Specification
├── ROADMAP.md                          # Development Roadmap & Task Milestones
├── AGENT_GUIDELINES.md                 # Agent Guidelines & Coding Instructions
└── SECURITY_GUIDE.md                   # Panduan Keamanan Sistem & Hardening Server
```
