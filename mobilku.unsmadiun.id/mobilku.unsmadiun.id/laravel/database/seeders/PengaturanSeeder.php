<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\PengaturanModel;

class PengaturanSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        PengaturanModel::firstOrCreate([
            'type'      =>"logo_url",
        ], [
            'content'   =>"/images/logo/logo.svg"
        ]);
        PengaturanModel::firstOrCreate([
            'type'      =>"hero_title",
        ], [
            'content'   =>"Design Portfolio A Journey in Art"
        ]);
        PengaturanModel::firstOrCreate([
            'type'      =>"hero_image_url",
        ], [
            'content'   =>"/images/banner/studiovaCover.webp"
        ]);
    }
}
