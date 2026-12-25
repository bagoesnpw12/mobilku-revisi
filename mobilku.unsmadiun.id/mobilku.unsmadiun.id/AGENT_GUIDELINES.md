# 🤖 Agent Guidelines & Coding Instructions — Mobilku UNS
> **Panduan Ketat untuk AI Assistant / Vibe Coding Agent dalam Membaca, Mengedit, dan Mengembangkan Codebase**

---

## 1. 🛡️ Prinsip Utama Agent (*Core Principles*)
1. **Preserve Business Logic:** Jangan pernah mengubah struktur tabel dan relasi database inti (`users`, `roles`, `privileges`, `pinjam_mobils`, `pengaturans`) tanpa instruksi eksplisit.
2. **Single Source of Truth:** Seluruh aturan warna, tipografi, dan token UI wajib mengacu pada `DESIGN_SYSTEM_GUIDE.md` dan `landing.css`.
3. **Safe Hosting Deployments:** Codebase ditujukan untuk production environment aaPanel Linux (PHP 8.2/8.3 & Nginx). Hindari absolute local paths yang berpotensi memicu *broken asset paths* pada environment hosting.

---

## 2. 🎨 Strict Anti-AI Slop & Visual Rules
Saat membuat atau merevisi halaman / komponen UI:
- ❌ **DILARANG MENGGUNAKAN BADGE KAPSUL OVERLOAD (`rounded-full`):**
  Gunakan sudut membulat proporsional yang berwibawa (`rounded-lg` atau `rounded-xl`).
- ❌ **DILARANG MENGGUNAKAN TEKS BERTUMPUK / DOUBLE COUNTERS:**
  Setiap metrik angka harus dipadukan dengan icon SVG berukuran presisi dan tipografi proporsional.
- ❌ **DILARANG MEMBIARKAN TEKS JATUH BERTUMPUK DENGAN KONTROLER:**
  Pastikan ada pembagian padding/spacing yang jelas antara area konten utama, tombol aksi, dan tabel data.
- ❌ **DEFAULT THEME DASHBOARD WAJIB LIGHT THEME:**
  Jangan biarkan dashboard otomatis mengikuti OS Dark Mode. Inisialisasi awal tema wajib selalu 'light'.

---

## 3. 📂 Aturan Struktur Folder & Penempatan File
- **Blade Public Views:** `laravel/resources/views/landing.blade.php` & `app.blade.php`.
- **Inertia React Pages:** `laravel/resources/js/pages/dashboard/**/*.tsx`.
- **Data Repositories:** `laravel/app/Repositories/PinjamMobilRepo.php`, `UserRepo.php`, `RoleRepo.php`, `PengaturanRepo.php`.
- **Global Shared Props:** Wajib dibagikan via `laravel/app/Http/Middleware/HandleInertiaRequests.php`.
- **Media & Assets:** Simpan aset gambar publik di `images/` dan symlink berkas surat di `storage/app/public/`.
- **Package Updates:** Saat membuat paket update untuk hosting, kemas dalam format `.zip` terstruktur relatif dari root direktori web.

---

## 4. ⌨️ Standar Eksekusi Perintah Terminal
Setelah melakukan perubahan view atau konfigurasi Laravel/Vite:
```bash
# 1. Bersihkan cache Laravel setelah update view Blade atau Config
php artisan view:clear
php artisan route:clear
php artisan config:clear
php artisan optimize:clear

# 2. Jika ada perubahan file TypeScript/React di frontend
npm run build
```
