# 🎨 Panduan Lengkap Design System & Standar UI/UX Mobilku UNS
> **Dokumen Spesifikasi Visual, Warna, Tipografi, Komponen UI, dan Aturan Desain Eksekutif**  
> Gunakan dokumen ini sebagai acuan utama (*single source of truth*) untuk memastikan antarmuka sistem Mobilku UNS memiliki tampilan visual yang **100% konsisten, mewah, berwibawa, responsif, dan modern**.

---

## 1. 🌈 Palet Warna Resmi (*Color Palette & Tokens*)

Design system Mobilku UNS mengadopsi identitas visual modern dengan kombinasi **UNS Royal Blue**, **Dark Midnight Blue**, **Soft Slate Canvas**, dan indikator status berkode warna presisi.

### A. Palet Warna Utama (*Primary & Brand Colors*)

| Nama Token | Kode HEX | Nilai Tailwind CSS | Penggunaan Utama |
| :--- | :--- | :--- | :--- |
| **UNS Royal Blue** | `#2F73F2` / `#1E40AF` | `bg-primary` / `bg-blue-600` | Tombol Utama (*Primary Button*), Link Aktif, Badge Fokus |
| **UNS Dark Midnight** | `#102D47` / `#081738` | `text-darkblue` / `bg-darkmode` | Teks Judul Utama H1/H2, Navbar Dark, Footer |
| **UNS Soft Canvas** | `#F5F9FF` / `#F8FAFC` | `bg-secondary` / `bg-slate-50` | Latar Belakang Seksi Tabel Data Pinjam & Modal |
| **UNS Slate Body** | `#547593` / `#64748B` | `text-lightgrey` / `text-slate-600` | Deskripsi, Paragraf, Teks Panduan |
| **Pure White** | `#FFFFFF` | `bg-white` | Latar Belakang Kartu Konten, Navbar Terang |
| **Border Line** | `#E2E8F0` / `#E5E7EB` | `border-gray-200` / `border-slate-200` | Garis Batas Kartu & Tabel (1px Presisi) |

### B. Palet Warna Status Peminjaman Mobil (*5 Lifecycle Statuses*)

| Status Booking | Kode HEX | Token Tailwind CSS | Arti & Kondisi Operasional |
| :--- | :--- | :--- | :--- |
| 🔴 **Pending** | `#DC2626` / `#FEE2E2` | `bg-red-100 text-red-700` | Permohonan baru diajukan, menunggu verifikasi berkas usulan surat tugas. |
| 🔵 **Booked (Diterima)** | `#2563EB` / `#DBEAFE` | `bg-blue-100 text-blue-700` | Permohonan disetujui pimpinan & mobil terjadwal. |
| 🟢 **On The Way (Live)** | `#059669` / `#DCFCE7` | `bg-green-100 text-green-700` | Mobil sedang dalam perjalanan dinas aktif pada jam & hari ini. |
| 🟠 **Completed (Selesai)** | `#EA580C` / `#FFEDD5` | `bg-orange-100 text-orange-700` | Kegiatan kedinasan telah selesai dilaksanakan. |
| ❌ **Rejected (Ditolak)** | `#991B1B` / `#FEE2E2` | `bg-red-100 text-red-700` | Permohonan peminjaman tidak disetujui / ditolak. |

---

## 2. 🔤 Standar Tipografi (*Typography System*)

Sistem menggunakan perpaduan tipografi modern berkarakter tegas dan mudah dibaca:

```html
<!-- Masukkan link font pada template <head> -->
<link rel="preconnect" href="https://fonts.bunny.net">
<link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700" rel="stylesheet" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">
```

### A. Hirarki Tipografi

| Level | Font Family | Weight | Ukuran (Desktop / Mobile) | Contoh Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Title** | `Instrument Sans` / `Montserrat` | `Bold (700)` s.d. `Black (900)` | `text-5xl` s.d. `text-6xl` (48px - 60px) | Judul Banner Utama Landing Page |
| **Section Title** | `Instrument Sans` / `Montserrat` | `Bold (700)` | `text-3xl` s.d. `text-5xl` (36px - 48px) | Judul Seksi "Data Pinjam", Nama Modul |
| **Card Title / Heading**| `Instrument Sans` / `Montserrat` | `SemiBold (600)` | `text-base` s.d. `text-xl` (16px - 20px) | Nama Peminjam, Judul Modal, Alert Title |
| **Body Paragraph** | `Inter` / `Instrument Sans` | `Regular (400)` / `Medium (500)`| `text-sm` s.d. `text-base` (14px - 16px) | Deskripsi Kegiatan, Teks Penjelasan |
| **Badges & Meta** | `Plus Jakarta Sans` / `Inter` | `Medium (500)` / `SemiBold (600)`| `text-xs` (12px) | Label Status Peminjaman, Tanggal & Jam |

---

## 3. 🚫 Aturan Desain Anti-AI Slop (*Design Constraints*)

Untuk menjaga estetika instansi resmi perguruan tinggi yang berwibawa:

1. ❌ **HILANGKAN BENTUK KAPSUL (`rounded-full`) PADA BADGE UTAMA:**
   - Gunakan sudut membulat proporsional: `rounded-lg` (8px) atau `rounded-xl` (12px).
2. ❌ **DILARANG MENGGUNAKAN FONT MONOSPACE UNTUK TEKS BIASA:**
   - Monospace font tidak boleh digunakan pada judul kartu, badge nama staf, atau nama kegiatan. Gunakan font proporsional (`Instrument Sans` / `Montserrat` / `Inter`).
3. ❌ **HINDARI KARTU BERTUMPUK TANPA STRUKTUR (*Card-in-Card Clutter*):**
   - Gunakan hierarki *Single-Layer Card* yang memiliki garis batas presisi 1px (`border border-gray-200`) dan bayangan halus (`shadow-sm`).
4. ❌ **JANGAN GUNAKAN DISTORSI ZOOM BERLEBIHAN (`hover:scale-110`):**
   - Transisi interaksi hover cukup menggunakan transisi warna atau elevasi halus (`duration-300 hover:bg-primary/90`).
5. ❌ **DASHBOARD WAJIB DEFAULT LIGHT MODE (TEMA TERANG):**
   - Pastikan kanvas kerja admin selalu bersih dan terang secara default.

---

## 4. 🧩 Komponen UI Standar (*Reusable Components*)

### A. Tombol Aksi (*Buttons*)

```html
<!-- 1. Tombol Utama Royal Blue (Solid CTA) -->
<a href="/dashboard" class="px-5 py-3 font-medium text-white border rounded-lg border-primary bg-primary hover:bg-transparent hover:text-primary hover:cursor-pointer duration-300 inline-flex items-center gap-2">
    <span>Pinjam Mobil</span>
</a>

<!-- 2. Tombol Sekunder Outline -->
<a href="#data-pinjam" class="px-10 py-3 font-medium text-primary border rounded-lg border-primary bg-transparent hover:bg-primary hover:text-white hover:cursor-pointer duration-300 inline-flex items-center gap-2">
    <span>Lihat Data</span>
</a>
```

### B. Badge Status Peminjaman Mobil

```html
<!-- Status: Pending -->
<span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-red-100 text-red-700 border border-red-200">
    Pending
</span>

<!-- Status: Booked (Diterima) -->
<span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-100 text-blue-700 border border-blue-200">
    Booked
</span>

<!-- Status: On The Way (Live) -->
<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-green-100 text-green-700 border border-green-200">
    <span class="size-2 rounded-full bg-green-600 animate-pulse"></span>
    On The Way
</span>

<!-- Status: Completed (Selesai) -->
<span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-orange-100 text-orange-700 border border-orange-200">
    Completed
</span>
```

### C. Tabel Data Pinjam Mobil (Executive Clean Table)

```html
<div class="relative z-20 rounded-2xl overflow-x-auto shadow-sm border border-gray-200">
    <table class="w-full text-sm text-left text-body bg-white">
        <thead class="text-sm bg-slate-50 border-b border-gray-200">
            <tr>
                <th class="w-[40px] px-6 py-4 font-bold text-darkblue">#</th>
                <th class="w-[180px] px-6 py-4 font-bold text-darkblue">Tanggal</th>
                <th class="w-[150px] px-6 py-4 font-bold text-darkblue">Jam</th>
                <th class="w-[200px] px-6 py-4 font-bold text-darkblue">Peminjam</th>
                <th class="px-6 py-4 font-bold text-darkblue">Keperluan</th>
                <th class="w-[120px] px-6 py-4 font-bold text-darkblue text-center">Status</th>
            </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
            <tr class="hover:bg-slate-50/70 transition-colors">
                <td class="px-6 py-4 font-medium text-darkblue">1</td>
                <td class="px-6 py-4">22/08/2026</td>
                <td class="px-6 py-4 font-medium">08:00 - 16:00</td>
                <td class="px-6 py-4 font-bold text-slate-800">Dr. Dosen Pengampu, M.Kom.</td>
                <td class="px-6 py-4 text-slate-600">Dinas Luar: Workshop Vokasi & Kunjungan Industri</td>
                <td class="px-6 py-4 text-center">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-green-100 text-green-700 border border-green-200">
                        <span class="size-2 rounded-full bg-green-600 animate-pulse"></span>
                        On The Way
                    </span>
                </td>
            </tr>
        </tbody>
    </table>
</div>
```

---

## 5. 🖼️ Struktur Landing Page & Hero Section

Struktur layout landing page interaktif dengan dekorasi pattern SVG:

```html
<section class="py-14 bg-white relative">
    <div class="container relative z-20 pt-24">
        <div class="relative z-20 grid lg:grid-cols-12 grid-cols-1 items-center gap-20 pb-10">
            
            <!-- Kolom Teks Kiri -->
            <div class="lg:col-span-7 col-span-1 space-y-8" data-aos="fade-right">
                <h1 class="text-darkblue md:text-6xl text-5xl font-bold leading-tight">
                    Sistem Monitoring Peminjaman Mobil UNS Madiun
                </h1>
                <p class="text-lightgrey text-lg max-w-xl">
                    Layanan terpadu reservasi dan pemantauan armada kendaraan dinas resmi Universitas Sebelas Maret Kampus Caruban Madiun.
                </p>
                <div class="flex items-center gap-5">
                    <a href="/dashboard" class="px-5 py-3 font-medium text-white rounded-lg bg-primary hover:bg-primary/90 transition-all shadow-md">
                        Pinjam Mobil
                    </a>
                    <a href="#data-pinjam" class="px-10 py-3 font-medium text-primary border rounded-lg border-primary hover:bg-primary hover:text-white transition-all">
                        Lihat Data
                    </a>
                </div>
            </div>

            <!-- Kolom Gambar Kanan -->
            <div class="relative lg:col-span-5 col-span-1 w-full z-10" data-aos="fade-left">
                <img src="/storage/hero_image.png" alt="Mobilku Hero" class="rounded-2xl shadow-xl w-full object-cover" />
            </div>

        </div>

        <!-- Pattern Dekorasi SVG -->
        <div class="absolute top-0 -left-10 opacity-70 pointer-events-none">
            <img src="/images/banner/pattern1.svg" alt="Pattern 1" width="141" height="141" />
        </div>
        <div class="absolute bottom-0 left-[53%] z-10 opacity-70 pointer-events-none">
            <img src="/images/banner/pattern2.svg" alt="Pattern 2" width="141" height="141" />
        </div>
    </div>
</section>
```

---

## 6. ⚙️ Konfigurasi Tailwind CSS v4 Theme Tokens

Konfigurasi `@theme` resmi di `resources/css/landing.css`:

```css
@import 'tailwindcss';

@theme {
  --color-primary: #2f73f2;
  --color-secondary: #f5f9ff;
  --color-lightgrey: #547593;
  --color-darkmode: #081738;
  --color-darklight: #000f30;
  --color-darkblue: #102d47;
  --color-lightdarkblue: #112145;

  /* Spacing & Breakpoints */
  --spacing-45: 45%;
  --breakpoint-xs: 420px;
}
```

---

## 7. 📋 Checklist Kepatuhan Standar Desain Mobilku

Saat melakukan pembaruan antarmuka atau menambah modul baru, pastikan:
- [ ] Font judul menggunakan **Instrument Sans** atau **Montserrat (Bold 700 / ExtraBold 800)**.
- [ ] Font isi teks menggunakan **Inter** atau **Plus Jakarta Sans**.
- [ ] Seluruh warna utama adalah **Royal Blue (`#2F73F2`)**, **Dark Midnight (`#102D47`)**, dan kanvas **Soft Blue/Slate (`#F5F9FF`)**.
- [ ] Indikator 5 status terstandarisasi: **Pending (Merah)**, **Booked (Biru)**, **On The Way (Hijau Live)**, **Completed (Oranye)**, **Rejected (Merah Gelap)**.
- [ ] Tidak ada badge berbentuk kapsul bulat berlebihan pada judul halaman atau kartu data.
- [ ] Dashboard admin selalu terinisialisasi dalam tema **Light Mode**.

---
*Dokumen ini dibuat resmi untuk menjaga konsistensi identitas visual dan estetika eksekutif ekosistem web Mobilku UNS Madiun.*
