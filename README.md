# Mobilku Revisi — Sistem Peminjaman Mobil Dinas UNS Madiun

Aplikasi manajemen peminjaman mobil dinas berbasis **Laravel 12**, **Inertia.js**, **React**, dan **TypeScript**.

## Fitur Utama
- **Peminjaman Mobil Dinas:**
  - Progress Bar 5 tahap (*Pinjam Mobil → Proses Peminjaman → Mobil Dipinjam → Proses Pengembalian → Selesai*).
  - Pemilihan kendaraan dengan pengecekan ketersediaan otomatis.
  - Dokumentasi foto odometer (OCR + konfirmasi), kondisi kendaraan, kebersihan, serta koordinat GPS keberangkatan & pengembalian.
  - Perhitungan jarak perjalanan (`KM akhir - KM awal`) dan estimasi BBM (`Jarak / 10`) otomatis di backend.
- **Riwayat Peminjaman:**
  - Ringkasan total permohonan, pemeriksaan kendaraan, peminjaman selesai, total kilometer, dan total estimasi BBM.
  - Pencarian dan filter berdasarkan kendaraan, peminjam, dan tanggal.
- **Notifikasi WhatsApp:**
  - Integrasi otomatis saat peminjaman dimulai dan selesai (konfigurasi melalui `.env`).

## Menjalankan Aplikasi Secara Lokal
1. Masuk ke folder Laravel:
   ```powershell
   cd mobilku.unsmadiun.id\mobilku.unsmadiun.id\laravel
   ```
2. Jalankan server backend dari folder `public`:
   ```powershell
   cd public
   php -S 127.0.0.1:8000 ../vendor/laravel/framework/src/Illuminate/Foundation/resources/server.php
   ```
3. Jalankan Vite dev server di terminal lain:
   ```powershell
   npm run dev
   ```
4. Buka `http://127.0.0.1:8000` di browser.
