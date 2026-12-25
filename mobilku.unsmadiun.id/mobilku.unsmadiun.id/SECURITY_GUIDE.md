# 🛡️ Panduan Keamanan Sistem & Hardening Server — Mobilku UNS
> **Standar Keamanan Aplikasi (Anti-Hack) & Optimasi Infrastruktur Anti-Down Server**  
> Dokumen ini memuat konfigurasi praktis untuk melindungi aplikasi web Mobilku UNS dan server aaPanel/Nginx dari serangan siber (DDoS, SQL Injection, Brute Force, XSS, File Exploit) serta menjaga server tetap stabil dan tidak mudah tumbang saat trafik tinggi.

---

## 1. 🛑 Perlindungan Terhadap Serangan Siber (Anti-Hack)

### A. Pencegahan SQL Injection & Database Tampering
- **Parameter Binding Otomatis:** Seluruh query ke database `unsmadiun_id_02` wajib menggunakan **Eloquent ORM** atau **Query Builder PDO Parameter Binding** (`where('id', $id)`). 
- ❌ **Dilarang keras menggunakan raw query konkatenasi string:**  
  ```php
  // SALAH (Rentan SQL Injection):
  DB::select("SELECT * FROM users WHERE username = '$username'");

  // BENAR (Aman & Terenkripsi):
  User::where('username', $username)->first();
  // ATAU:
  DB::select("SELECT * FROM users WHERE username = ?", [$username]);
  ```
- **Mass Assignment Protection:** Seluruh Model Eloquent (`User`, `RoleModel`, `PinjamMobilModel`, `PengaturanModel`) wajib mendefinisikan `$fillable` secara eksplisit. Jangan pernah mengizinkan `$guarded = []` tanpa validasi Formik/Request Form.

---

### B. Proteksi Brute Force Login & Rate Limiting
Untuk mencegah bot/penyerang mencoba ribuan kombinasi password secara berulang:
- **Konfigurasi Rate Limiter pada Auth Route (`bootstrap/app.php` / `RouteServiceProvider`):**
  ```php
  RateLimiter::for('login', function (Request $request) {
      return Limit::perMinute(5)->by($request->ip() . $request->input('username'));
  });
  ```
- Jika user gagal login 5 kali berturut-turut, sistem otomatis mengunci akses login sementara selama 1 menit (HTTP 429 Too Many Requests).

---

### C. Validasi Keamanan Upload Berkas Surat Tugas (Anti-Webshell / Malware)
Pada modul upload dokumen usulan surat tugas & SK dinas (`/dashboard/pinjam_mobils`):
- **Validasi Ekstensi & MIME Type Ketat:**
  ```php
  $request->validate([
      'file' => 'required|file|mimes:pdf,docx,jpg,png|max:5120', // Maksimal 5 MB
  ]);
  ```
- **Penyimpanan Aman:** Simpan file dengan nama hash acak (`$file->hashName()`) di direktori storage publik (`storage/app/public/dokumen/`), bukan dengan nama asli berkas yang berpotensi memuat double-extension berbahaya (`exploit.php.jpg`).

---

### D. Header Keamanan HTTP (Security Headers)
Pasang konfigurasi header keamanan berikut pada konfigurasi virtual host Nginx di aaPanel (*Website -> Config -> Nginx Configuration*):

```nginx
# 1. Mencegah Clickjacking (Website tidak bisa di-embed di iframe situs luar)
add_header X-Frame-Options "SAMEORIGIN" always;

# 2. Mencegah MIME-Type Sniffing
add_header X-Content-Type-Options "nosniff" always;

# 3. Proteksi XSS Filter
add_header X-XSS-Protection "1; mode=block" always;

# 4. Kebijakan Pengiriman Referrer
add_header Referrer-Policy "strict-origin-when-cross-origin" always;

# 5. Enforce HTTPS Strict Transport Security (HSTS)
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload" always;

# 6. Sembunyikan Versi Server Nginx & PHP
server_tokens off;
```

---

## 2. ⚡ Pencegahan Server Down & Optimasi Trafik Tinggi (Anti-Crash)

### A. Proteksi DDoS & Flood Request di Level Nginx
Untuk mencegah server CPU 100% dan RAM habis akibat dibanjiri bot/serangan HTTP Flood, tambahkan rule `limit_req` di block `http {}` Nginx:

```nginx
# Batasi 10 request per detik per IP address dengan toleransi burst 20
limit_req_zone $binary_remote_addr zone=mobilku_limit:10m rate=10r/s;
limit_conn_zone $binary_remote_addr zone=mobilku_conn:10m;

server {
    ...
    # Terapkan rate limit pada seluruh request web
    limit_req zone=mobilku_limit burst=20 nodelay;
    limit_conn mobilku_conn 20;

    # Blokir akses langsung ke file sensitif (.env, .git, .htaccess)
    location ~ /\.(?!well-known).* {
        deny all;
        access_log off;
        log_not_found off;
    }
}
```

---

### B. Optimasi PHP-FPM (Mencegah Error 502/504 Bad Gateway)
Buka menu **PHP 8.2 / 8.3 -> Service -> Configuration / Performance Tuning** di aaPanel, lalu sesuaikan nilai pool worker:

| Parameter | Server RAM 2 GB - 4 GB | Server RAM 8 GB | Keterangan |
| :--- | :--- | :--- | :--- |
| `pm` | `dynamic` | `dynamic` | Mode alokasi worker dinamis |
| `pm.max_children` | `30 - 50` | `80 - 120` | Batas maksimal proses PHP simultan |
| `pm.start_servers` | `10` | `20` | Jumlah worker aktif saat startup |
| `pm.min_spare_servers` | `5` | `10` | Minimal worker cadangan standby |
| `pm.max_spare_servers` | `20` | `40` | Maksimal worker cadangan standby |
| `pm.max_requests` | `1000` | `2000` | Restart worker setelah N request untuk mencegah memory leak |

---

### C. Optimasi Cache Produksi Laravel
Pastikan perintah optimasi cache dijalankan saat deploy di server production:
```bash
# 1. Cache Konfigurasi & Routes
php artisan config:cache
php artisan route:cache

# 2. Kompilasi & Cache View Blade
php artisan view:cache

# 3. Optimasi Autoloader Composer
composer install --optimize-autoloader --no-dev
```

---

### D. Optimasi Database MySQL (Mencegah Slow Query Lock)
- **Index Database:** Pastikan seluruh kolom yang sering difilter (`tgl_pinjam`, `user_id`, `status`, `sumber_dana_kegiatan`) memiliki index InnoDB.
- **Aktifkan InnoDB Buffer Pool:** Di aaPanel MySQL Config, set `innodb_buffer_pool_size` sebesar **50% s.d. 60%** dari total RAM server.

---

## 3. 🔒 Izin Berkas (*File Permissions*) yang Aman

Jalankan perintah ini di direktori root aplikasi di server untuk mengunci berkas sensitif:

```bash
# 1. Set kepemilikan user web server (aaPanel default: www:www)
chown -R www:www /www/wwwroot/mobilku.unsmadiun.id

# 2. Set permission direktori umum ke 755 dan file ke 644
find /www/wwwroot/mobilku.unsmadiun.id -type d -exec chmod 755 {} \;
find /www/wwwroot/mobilku.unsmadiun.id -type f -exec chmod 644 {} \;

# 3. Berikan izin tulis HANYA pada direktori storage dan cache
chmod -R 775 /www/wwwroot/mobilku.unsmadiun.id/mobilku.unsmadiun.id/laravel/storage
chmod -R 775 /www/wwwroot/mobilku.unsmadiun.id/mobilku.unsmadiun.id/laravel/bootstrap/cache

# 4. Kunci file .env agar tidak bisa dibaca oleh publik
chmod 600 /www/wwwroot/mobilku.unsmadiun.id/mobilku.unsmadiun.id/laravel/.env
```

---

## 4. 💾 Strategi Backup Otomatis (Disaster Recovery)

Untuk menjamin ketersediaan data saat terjadi insiden perangkat keras:
1. **Jadwal Backup Database Harian (Cron Job aaPanel):**
   * Buat cron job tipe *Backup Database* (`unsmadiun_id_02`) setiap pukul **02:00 WIB** dini hari. Simpan cadangan minimal 7 hari terakhir.
2. **Jadwal Backup Kode & Direktori Web Mingguan:**
   * Buat cron job tipe *Backup Site Directory* setiap hari Minggu pukul **03:00 WIB**.
3. **Simpan Cadangan di Cloud/Drive Terpisah:**
   * Aktifkan integrasi plugin *Google Drive Backup* atau *FTP Remote Storage* di aaPanel.

---

## 5. 🚨 SOP Tanggap Darurat (*Emergency Checklist*)

Jika server mengalami lonjakan trafik atau indikasi serangan:
1. **Cek Penggunaan Resource Server:**
   ```bash
   htop       # Pantau CPU & RAM
   df -h      # Cek sisa kapasitas harddisk
   ```
2. **Restart Service Web & PHP:**
   ```bash
   systemctl restart php-fpm-83   # atau php-fpm-82
   systemctl reload nginx
   ```
3. **Analisis Log Akses yang Mencurigakan:**
   ```bash
   tail -n 100 /www/wwwlogs/mobilku.unsmadiun.id.log
   tail -n 100 /www/wwwroot/mobilku.unsmadiun.id/mobilku.unsmadiun.id/laravel/storage/logs/laravel.log
   ```
4. **Blokir IP Penyerang Melalui Firewall aaPanel / UFW:**
   ```bash
   ufw deny from <IP_PENYERANG> to any
   ```
