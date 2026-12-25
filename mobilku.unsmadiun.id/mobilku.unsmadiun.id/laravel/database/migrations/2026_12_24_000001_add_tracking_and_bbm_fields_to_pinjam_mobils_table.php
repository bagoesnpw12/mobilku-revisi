<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('pinjam_mobils', function (Blueprint $table) {
            $table->string('nama_kendaraan')->nullable()->after('user_id');
            $table->unsignedInteger('km_awal')->nullable()->after('status');
            $table->text('kondisi_awal')->nullable()->after('km_awal');
            $table->string('foto_kondisi_awal')->nullable()->after('kondisi_awal');
            $table->string('dokumentasi_awal')->nullable()->after('foto_kondisi_awal');
            $table->unsignedInteger('km_akhir')->nullable()->after('dokumentasi_awal');
            $table->text('kondisi_akhir')->nullable()->after('km_akhir');
            $table->string('foto_kondisi_akhir')->nullable()->after('kondisi_akhir');
            $table->unsignedInteger('jarak_perjalanan')->nullable()->after('foto_kondisi_akhir');
            $table->decimal('estimasi_bbm', 8, 2)->nullable()->after('jarak_perjalanan');
        });
    }

    public function down(): void
    {
        Schema::table('pinjam_mobils', function (Blueprint $table) {
            $table->dropColumn([
                'nama_kendaraan',
                'km_awal',
                'kondisi_awal',
                'foto_kondisi_awal',
                'dokumentasi_awal',
                'km_akhir',
                'kondisi_akhir',
                'foto_kondisi_akhir',
                'jarak_perjalanan',
                'estimasi_bbm',
            ]);
        });
    }
};
