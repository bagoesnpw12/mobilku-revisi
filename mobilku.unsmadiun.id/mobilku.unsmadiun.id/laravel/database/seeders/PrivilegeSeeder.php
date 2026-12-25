<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PrivilegeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //PERMISSION FORMAT DATA
        $permissions=[];

        //--role
        $permissions=array_merge([], $permissions, [
            [
                'permission'    =>"role_add",
                'nama_permission'=>"Menambah Role",
                'data'          =>[],
                'keterangan'    =>"Menambah Role serta Permissionnya",
                'kategori'      =>"Role",
                'pilihan'       =>""
            ],
            [
                'permission'    =>"role_update",
                'nama_permission'=>"Mengubah Role",
                'data'          =>[],
                'keterangan'    =>"Mengubah Role serta Permissionnya",
                'kategori'      =>"Role",
                'pilihan'       =>""
            ],
            [
                'permission'    =>"role_delete",
                'nama_permission'=>"Menghapus Role",
                'data'          =>[],
                'keterangan'    =>"Menghapus Role serta Permissionnya",
                'kategori'      =>"Role",
                'pilihan'       =>""
            ]
        ]);

        //--user
        $permissions=array_merge([], $permissions, [
            [
                'permission'    =>"user_sync",
                'nama_permission'=>"Menambah User",
                'data'          =>[],
                'keterangan'    =>"Menambah User",
                'kategori'      =>"User",
                'pilihan'       =>""
            ],
            [
                'permission'    =>"user_update",
                'nama_permission'=>"Mengubah User",
                'data'          =>[],
                'keterangan'    =>"Mengubah User",
                'kategori'      =>"User",
                'pilihan'       =>""
            ],
            [
                'permission'    =>"user_role_update",
                'nama_permission'=>"Mengubah Role User",
                'data'          =>[],
                'keterangan'    =>"Mengubah Role User",
                'kategori'      =>"User",
                'pilihan'       =>""
            ],
            // [
            //     'permission'    =>"user_delete",
            //     'nama_permission'=>"Menghapus User",
            //     'data'          =>[],
            //     'keterangan'    =>"Menghapus User",
            //     'kategori'      =>"User",
            //     'pilihan'       =>""
            // ]
        ]);

        //--pengaturan
        $permissions=array_merge([], $permissions, [
            [
                'permission'    =>"pengaturan",
                'nama_permission'=>"Pengaturan Aplikasi",
                'data'          =>[],
                'keterangan'    =>"Pengaturan Aplikasi",
                'kategori'      =>"Pengaturan",
                'pilihan'       =>""
            ]
        ]);

        //--pinjam mobil
        $permissions=array_merge([], $permissions, [
            [
                'permission'    =>"pinjam_mobil_add",
                'nama_permission'=>"Menambah Pinjam Mobil",
                'data'          =>[],
                'keterangan'    =>"Menambah Pinjam Mobil",
                'kategori'      =>"Pinjam Mobil",
                'pilihan'       =>""
            ],
            [
                'permission'    =>"pinjam_mobil_update",
                'nama_permission'=>"Mengubah Pinjam Mobil",
                'data'          =>[],
                'keterangan'    =>"Mengubah Pinjam Mobil",
                'kategori'      =>"Pinjam Mobil",
                'pilihan'       =>""
            ],
            [
                'permission'    =>"pinjam_mobil_update_status",
                'nama_permission'=>"Mengubah Status Pinjam Mobil",
                'data'          =>[],
                'keterangan'    =>"Mengubah Status Pinjam Mobil",
                'kategori'      =>"Pinjam Mobil",
                'pilihan'       =>""
            ],
            [
                'permission'    =>"pinjam_mobil_delete",
                'nama_permission'=>"Menghapus Pinjam Mobil",
                'data'          =>[],
                'keterangan'    =>"Menghapus Pinjam Mobil",
                'kategori'      =>"Pinjam Mobil",
                'pilihan'       =>""
            ],
            [
                'permission'    =>"pinjam_mobil_all",
                'nama_permission'=>"Menampilkan Semua Pinjam Mobil",
                'data'          =>[],
                'keterangan'    =>"Menampilkan Semua Pinjam Mobil",
                'kategori'      =>"Pinjam Mobil",
                'pilihan'       =>""
            ],
            [
                'permission'    =>"pinjam_mobil_specific_user",
                'nama_permission'=>"Pinjam Mobil Spesifik User",
                'data'          =>[],
                'keterangan'    =>"Pinjam Mobil Spesifik User",
                'kategori'      =>"Pinjam Mobil",
                'pilihan'       =>""
            ]
        ]);
    }
}
