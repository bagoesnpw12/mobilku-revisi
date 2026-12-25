<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('pinjam_mobils', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger("user_id")->comment("peminjam, dari master");
            $table->date("tgl_pinjam");
            $table->time("jam_mulai");
            $table->time("jam_selesai");
            $table->text("usulan_surat_tugas");
            $table->text("surat_tugas");
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pinjam_mobils');
    }
};
