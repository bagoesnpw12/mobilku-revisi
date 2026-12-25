# 🧭 Product Requirements Document (PRD) — Mobilku UNS Madiun
> **Bintang Utara (North Star) & Spesifikasi Kebutuhan Produk Sistem Mobilku UNS**

---

## 1. 🎯 Visi & Tujuan Produk
**Mobilku UNS Madiun** adalah platform digital operasional terpadu yang memfasilitasi civitas akademika **Universitas Sebelas Maret (UNS) Kampus Caruban - Madiun** dalam memantau ketersediaan armada kendaraan dinas operasional kampus, mengajukan permohonan peminjaman mobil dinas untuk tugas kedinasan/akademik, memvalidasi berkas surat tugas, dan melacak status perjalanan dinas secara otomatis, transparan, dan **100% bebas bentrok**.

### 🌟 Masalah yang Diselesaikan:
1. **Bentrok Jadwal Penggunaan Mobil Dinas:** Acara dinas luar, pengabdian masyarakat, atau seminar antar unit sering kali bentrok jadwal di hari dan jam yang sama.
2. **Birokrasi Permohonan Manual & Surat Tertumpuk:** Pengajuan manual dengan formulir fisik rentan hilang dan lambat mendapatkan disposisi persetujuan pimpinan.
3. **Ketidaktahuan Status Keberangkatan Armada:** Dosen dan staf tidak mengetahui apakah mobil dinas sedang standby di kampus, sedang dalam perjalanan dinas (*On The Way*), atau sudah kembali.

---

## 2. 👥 Target Pengguna (*User Personas & Roles*)

| Peran Pengguna | Deskripsi Kebutuhan & Ekspektasi |
| :--- | :--- |
| **Dosen & Tenaga Kependidikan (Tendik)** | Mengajukan permohonan peminjaman mobil dinas untuk keperluan kedinasan, mengunggah usulan surat tugas, dan memantau status persetujuan secara mandiri. |
| **Verifikator BMN & Pimpinan Kampus** | Memeriksa kelayakan permohonan, memvalidasi sumber dana (Sireva/Hibah/Prodi), menyetujui permohonan (*Approve/Reject*), dan mengunggah Surat Tugas resmi. |
| **Pengemudi / Driver Operasional** | Mengetahui jadwal keberangkatan armada, nama dosen PIC peminjam, destinasi dinas luar, dan jam kepulangan mobil. |
| **Administrator / Koordinator Kampus** | Memantau rekapitulasi operasional secara menyeluruh, mengelola hak akses role sistem, sinkronisasi SSO user, dan kustomisasi konten aplikasi. |

---

## 3. ⚡ Fitur Utama Sistem (*Core Features*)

### A. Alur Formulir Peminjaman Standar SOP (8 Field Presisi)
- **Field Validasi Utama:**
  1. *Peminjam / Pemohon (Otomatis terkunci untuk role Dosen/Tendik).*
  2. *Tanggal Pelaksanaan Peminjaman.*
  3. *Jam Operasional (Jam Mulai & Jam Selesai).*
  4. *Kegiatan / Keperluan (Deskripsi rinci agenda).*
  5. *Sumber Dana Kegiatan (`Dana Sireva`, `Dana Hibah`, `Dana Program Studi`).*
  6. *Upload Berkas Usulan Surat Tugas (PDF / DOCX).*
  7. *Upload Berkas Surat Tugas Resmi (Diisi saat persetujuan).*
  8. *Status Persetujuan (`Pending`, `Approved`, `Rejected`).*

### B. Siklus Status Booking Cerdas (*Live Booking Lifecycle*)
Sistem secara otomatis menghitung status peminjaman berdasarkan waktu server saat ini (*Carbon Time Engine*):
- 🔴 **Pending:** Permohonan baru diajukan, menunggu verifikasi berkas dari pimpinan.
- 🔵 **Booked (Terjadwal):** Permohonan disetujui, mobil telah teralokasikan.
- 🟢 **On The Way (Sedang Digunakan / Live):** Mobil sedang aktif dalam perjalanan dinas pada hari pelaksanaan dan jam saat ini berada dalam rentang `jam_mulai` s.d. `jam_selesai`.
- 🟠 **Completed (Selesai):** Waktu dinas telah terlewati secara otomatis kembali ke status selesai.
- ❌ **Rejected (Ditolak):** Permohonan ditolak dengan notifikasi status jelas.

### C. Infografis Publik & Live Dashboard (Tanpa Harus Login)
- Halaman depan publik (`/`) menampilkan **10 Riwayat Peminjaman Terkini** lengkap dengan tanggal, jam, nama peminjam, keperluan dinas, dan badge status visual berwarna.
- Header hero banner yang dinamis, dapat disesuaikan langsung melalui menu **Pengaturan** dashboard tanpa perlu edit kode.

### D. Single Sign-On (SSO) & Multi-Role Dashboard
- Terintegrasi langsung dengan ekosistem SSO Super App UNS Madiun (`unsmadiun.id`).
- Dashboard default **Light Mode (Tema Terang)** untuk memastikan konsistensi visual di seluruh workstation kampus.
- Proteksi isolasi data: Role dosen hanya dapat melihat dan mengelola data miliknya sendiri (`pinjam_mobil_specific_user`).

---

## 4. 📈 Metrik Keberhasilan (*Success Metrics*)
- **Zero Vehicle Conflict (0% Bentrok Jadwal):** Tidak ada jadwal perjalanan dinas yang tumpang tindih pada jam yang sama tanpa persetujuan khusus.
- **Waktu Pengajuan < 2 Menit:** Dosen/staf dapat mengajukan peminjaman dan mengunggah berkas usulan dalam hitungan klik.
- **Transparansi 100% Status Armada:** Seluruh civitas akademika dapat memantau status operasional kendaraan dinas secara real-time dari landing page.
