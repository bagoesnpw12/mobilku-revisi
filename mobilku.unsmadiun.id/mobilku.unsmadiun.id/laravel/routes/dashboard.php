<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;


Route::controller(DashboardController::class)->group(function(){
    Route::get('/', 'index')->name("dashboard");
    Route::get("/pinjam_mobils", "pinjam_mobil");
    Route::get("/riwayat_peminjaman", "riwayat_peminjaman");
    Route::get("/pengaturans", "pengaturan");
    Route::get("/users", "user");
    Route::get("/roles", "role");
});