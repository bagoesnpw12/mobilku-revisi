<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('pinjam_mobils', function (Blueprint $table) {
            $table->string('foto_odometer_awal')->nullable()->after('km_awal');
            $table->string('foto_bersih_awal')->nullable()->after('foto_kondisi_awal');
            $table->string('koordinat_awal')->nullable()->after('dokumentasi_awal');
            $table->timestamp('waktu_mulai_pinjam')->nullable()->after('koordinat_awal');

            $table->string('foto_odometer_akhir')->nullable()->after('km_akhir');
            $table->string('foto_bersih_akhir')->nullable()->after('foto_kondisi_akhir');
            $table->json('checklist_kebersihan')->nullable()->after('foto_bersih_akhir');
            $table->string('koordinat_akhir')->nullable()->after('checklist_kebersihan');
            $table->timestamp('waktu_selesai_pinjam')->nullable()->after('koordinat_akhir');
        });
    }

    public function down(): void
    {
        Schema::table('pinjam_mobils', function (Blueprint $table) {
            $table->dropColumn([
                'foto_odometer_awal',
                'foto_bersih_awal',
                'koordinat_awal',
                'waktu_mulai_pinjam',
                'foto_odometer_akhir',
                'foto_bersih_akhir',
                'checklist_kebersihan',
                'koordinat_akhir',
                'waktu_selesai_pinjam',
            ]);
        });
    }
};
