# 🗺️ Development Roadmap & Task Milestones — Mobilku UNS
> **Pelacakan Riwayat Pengerjaan Fitur (Changelog) dan Rencana Pemeliharaan Sistem**

---

## ✅ Fase 1: Inisialisasi & Pondasi Sistem (Selesai)
- [x] Inisialisasi arsitektur **Laravel 12/13 + React 19 + Inertia.js v2 + Vite + Tailwind CSS v4**.
- [x] Konfigurasi environment database MySQL 8 (`unsmadiun_id_02`).
- [x] Integrasi autentikasi Single Sign-On (SSO) terpusat dengan Master Data UNS (`unsmadiun.id`).
- [x] Konfigurasi middleware keamanan session 24 jam, proteksi CSRF, dan validasi status user aktif.
- [x] Standardisasi tema dashboard default ke **Light Mode (Tema Terang)** untuk konsistensi visual di seluruh workstation.

---

## ✅ Fase 2: Skema Database & Manajemen Otorisasi RBAC (Selesai)
- [x] Perancangan dan migrasi 12 tabel database: `users`, `roles`, `privileges`, `pinjam_mobils`, `pengaturans`, `sessions`, `jobs`, `cache`.
- [x] Implementasi Role-Based Access Control (RBAC) dinamis dengan atribut permissions berbasis array JSON di `RoleModel`.
- [x] Modul sinkronisasi akun user dari UNS Master Data (`/dashboard/users`).
- [x] Modul konfigurasi hak akses & role dinamis (`/dashboard/roles`).
- [x] Konfigurasi pengaturan master aplikasi dinamis (`logo_url`, `hero_image_url`, `hero_title`).

---

## ✅ Fase 3: Formulir Peminjaman Mobil Dinas & Validasi Dokumen (Selesai)
- [x] Pembuatan antarmuka mandiri **Pinjam Mobil** (`/dashboard/pinjam_mobils`).
- [x] Implementasi formulir permohonan dinas lengkap dengan 8 field standar:
  1. *Peminjam / Pemohon (Dosen / Tendik)*
  2. *Tanggal Pelaksanaan Peminjaman*
  3. *Jam Mulai & Jam Selesai (Format HH:mm)*
  4. *Deskripsi Kegiatan / Agenda Kedinasan*
  5. *Dropdown Sumber Dana Kegiatan (Dana Sireva, Dana Hibah, Dana Program Studi)*
  6. *Upload Berkas Usulan Surat Tugas (PDF/DOCX)*
  7. *Upload Berkas Surat Tugas / SK Resmi dari Pimpinan*
  8. *Status Persetujuan (Pending, Approved, Rejected)*
- [x] Filter cerdas berdasarkan User Pemohon, Status Persetujuan, dan Sumber Dana Kegiatan.
- [x] Proteksi isolasi data: Akun dosen/pemohon hanya dapat melihat & mengajukan data miliknya sendiri (`pinjam_mobil_specific_user`).

---

## ✅ Fase 4: Pelacakan Status Real-Time & Live Booking Lifecycle (Selesai)
- [x] Implementasi algoritma siklus status booking cerdas (*Lifecycle Calculation*) di backend (`LandingController`):
  - 🔴 **Pending:** Menunggu verifikasi berkas dan persetujuan pimpinan.
  - 🔵 **Booked:** Disetujui secara resmi dan jadwal tercatat dalam sistem.
  - 🟢 **On The Way (Sedang Digunakan / Live):** Aktif pada hari pelaksanaan dan jam saat ini berada dalam rentang `jam_mulai` s.d. `jam_selesai`.
  - 🟠 **Completed (Selesai):** Waktu kegiatan telah berakhir (`tgl_pinjam` + `jam_selesai` terlewati).
  - ❌ **Rejected:** Permohonan ditolak oleh verifikator/pimpinan.
- [x] Aksi cepat update status persetujuan terverifikasi (*SweetAlert2 Confirmation Dialog*).

---

## ✅ Fase 5: Landing Page Publik & Polish Visual (Selesai)
- [x] Rancang bangun landing page responsif (`landing.blade.php`) dengan Tailwind CSS v4 & library AOS (*Animate On Scroll*).
- [x] Header navbar pintar dengan transisi background transparan ke glassmorphism saat di-scroll.
- [x] Hero section dinamis terhubung langsung dengan `pengaturans` (Judul Hero, Banner Utama, Logo Resmi UNS).
- [x] Tabel infografis interaktif menampilkan **10 Data Peminjaman Mobil Terkini** dengan badge status berkode warna presisi.
- [x] Tombol CTA langsung menuju portal login & form permohonan mobil.

---

## 🔮 Fase 6: Rencana Pemeliharaan & Pengembangan Masa Depan
- [ ] **Push Notification WhatsApp / Telegram Bot:** Otomatisasi pengiriman notifikasi persetujuan peminjaman ke Dosen Pemohon dan Sopir / Driver operasional kampus.
- [ ] **Cetak Otomatis SPPD / Surat Jalan (PDF Resmi):** Fitur generate dokumen Surat Perintah Perjalanan Dinas (SPPD) dan lembar disposisi bertanda tangan barcode QR Code.
- [ ] **Integrasi IoT Telematika / GPS Tracker:** Pemantauan posisi koordinat mobil dinas secara live di peta interaktif saat status *On The Way*.
- [ ] **Modul Log Perawatan & Bahan Bakar (BBM):** Pencatatan riwayat servis berkala, ganti oli, odometer kilometer, dan klaim konsumsi BBM per perjalanan.
