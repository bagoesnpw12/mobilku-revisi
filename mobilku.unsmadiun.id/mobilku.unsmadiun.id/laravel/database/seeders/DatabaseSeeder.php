<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\RoleModel;
use App\Models\PengaturanModel;
use App\Models\PinjamMobilModel;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Seed Privileges
        $this->call(PrivilegeSeeder::class);

        // 2. Seed Pengaturan
        PengaturanModel::updateOrCreate([
            'type' => 'logo_url',
        ], [
            'content' => '/images/logo/uns_logo.png'
        ]);

        PengaturanModel::updateOrCreate([
            'type' => 'hero_title',
        ], [
            'content' => 'Reservasi Cerdas & Bebas Bentrok'
        ]);

        PengaturanModel::updateOrCreate([
            'type' => 'hero_image_url',
        ], [
            'content' => '/images/banner/hero_car_fleet.jpg'
        ]);

        // 3. Seed Roles
        RoleModel::updateOrCreate(['role' => 'peminjam'], [
            'nama_role' => 'Peminjam Mobil',
            'keterangan' => 'Untuk peminjam mobil umum',
            'permissions' => ['pinjam_mobil_specific_user', 'pinjam_mobil_add', 'pinjam_mobil_delete']
        ]);

        RoleModel::updateOrCreate(['role' => 'dosen'], [
            'nama_role' => 'Dosen UNS Madiun',
            'keterangan' => 'Hak akses dosen pemohon kendaraan dinas',
            'permissions' => ['pinjam_mobil_specific_user', 'pinjam_mobil_add', 'pinjam_mobil_update']
        ]);

        RoleModel::updateOrCreate(['role' => 'Tendik'], [
            'nama_role' => 'Tendik',
            'keterangan' => 'Tenaga Kependidikan dan operasional BMN',
            'permissions' => ['pinjam_mobil_add', 'pinjam_mobil_specific_user', 'pinjam_mobil_update_status']
        ]);

        // 4. Seed Users
        $admin = User::updateOrCreate(
            ['username' => 'admin_test'],
            [
                'name' => 'Super Administrator',
                'password' => 'admin',
                'role' => 'admin',
                'avatar_url' => '',
                'no_wa' => '081234567890',
                'email' => 'admin_test@gmail.com',
                'tipe_user' => 'admin',
                'status' => 'active'
            ]
        );

        $dosen1 = User::updateOrCreate(
            ['username' => 'darmawan'],
            [
                'name' => 'Darmawan Lahru Riatma, S.Kom., M.MT.',
                'password' => 'darmawan',
                'role' => 'dosen',
                'avatar_url' => '',
                'no_wa' => '085648918953',
                'email' => 'darmawan@staff.uns.ac.id',
                'tipe_user' => 'dosen',
                'status' => 'active'
            ]
        );

        $dosen2 = User::updateOrCreate(
            ['username' => 'yusuf'],
            [
                'name' => 'Yusuf Fadlila Rachman, S.Kom., M.Kom.',
                'password' => 'yusuf',
                'role' => 'dosen',
                'avatar_url' => '',
                'no_wa' => '085712963045',
                'email' => 'yusuf@staff.uns.ac.id',
                'tipe_user' => 'dosen',
                'status' => 'active'
            ]
        );

        $tendik1 = User::updateOrCreate(
            ['username' => 'bagus'],
            [
                'name' => 'Bagus Iksan Sukoco, A.M.Kom.',
                'password' => 'bagus',
                'role' => 'Tendik',
                'avatar_url' => '',
                'no_wa' => '08133103316',
                'email' => 'bagus@staff.uns.ac.id',
                'tipe_user' => 'tendik',
                'status' => 'active'
            ]
        );

        // 5. Seed Sample Pinjam Mobil (Real Data Mapping)
        $today = Carbon::now()->toDateString();
        $tomorrow = Carbon::now()->addDay()->toDateString();
        $yesterday = Carbon::now()->subDay()->toDateString();

        PinjamMobilModel::updateOrCreate(
            ['kegiatan' => 'Kunjungan Industri & Penandatanganan MoU Vokasi di Madiun Kota'],
            [
                'user_id' => $dosen1->id,
                'tgl_pinjam' => $today,
                'jam_mulai' => '07:30:00',
                'jam_selesai' => '17:00:00',
                'sumber_dana_kegiatan' => 'dana_program_studi',
                'usulan_surat_tugas' => 'usulan_surat_tugas_darmawan.pdf',
                'surat_tugas' => 'surat_tugas_resmi_darmawan.pdf',
                'status' => 'approved'
            ]
        );

        PinjamMobilModel::updateOrCreate(
            ['kegiatan' => 'Pameran Great Expo Surabaya & Diseminasi Produk Riset Terapan'],
            [
                'user_id' => $dosen2->id,
                'tgl_pinjam' => $tomorrow,
                'jam_mulai' => '06:30:00',
                'jam_selesai' => '21:00:00',
                'sumber_dana_kegiatan' => 'dana_hibah',
                'usulan_surat_tugas' => 'usulan_expo_surabaya.pdf',
                'surat_tugas' => 'sk_tugas_surabaya.pdf',
                'status' => 'approved'
            ]
        );

        PinjamMobilModel::updateOrCreate(
            ['kegiatan' => 'Pengambilan Berkas Akreditasi & Koordinasi Sarpras BMN Kampus Pusat Solo'],
            [
                'user_id' => $tendik1->id,
                'tgl_pinjam' => $tomorrow,
                'jam_mulai' => '08:00:00',
                'jam_selesai' => '16:00:00',
                'sumber_dana_kegiatan' => 'dana_sireva',
                'usulan_surat_tugas' => 'usulan_bmn_solo.pdf',
                'surat_tugas' => '',
                'status' => 'pending'
            ]
        );

        PinjamMobilModel::updateOrCreate(
            ['kegiatan' => 'Pendampingan Pengabdian Masyarakat Program Desa Binaan Caruban'],
            [
                'user_id' => $dosen1->id,
                'tgl_pinjam' => $yesterday,
                'jam_mulai' => '08:00:00',
                'jam_selesai' => '15:00:00',
                'sumber_dana_kegiatan' => 'dana_hibah',
                'usulan_surat_tugas' => 'usulan_pengmas.pdf',
                'surat_tugas' => 'surat_tugas_pengmas.pdf',
                'status' => 'approved'
            ]
        );
    }
}
