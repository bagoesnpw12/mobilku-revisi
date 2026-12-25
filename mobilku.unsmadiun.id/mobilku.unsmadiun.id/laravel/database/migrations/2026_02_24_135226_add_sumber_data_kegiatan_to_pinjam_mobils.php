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
        Schema::table('pinjam_mobils', function (Blueprint $table) {
            $table->string("sumber_dana_kegiatan")->after("kegiatan");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('pinjam_mobils', function (Blueprint $table) {
            $table->dropColumn("sumber_dana_kegiatan");
        });
    }
};
