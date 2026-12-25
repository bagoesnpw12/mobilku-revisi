<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\FileController;
use App\Http\Controllers\Api\PinjamMobilController;
use App\Http\Controllers\Api\PengaturanController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\RoleController;


//FILE
Route::controller(FileController::class)->prefix("/file")->group(function(){
    Route::post("/upload", "upload");
    Route::post("/upload_avatar", "upload_avatar");
});

//PENGATURAN
Route::controller(PengaturanController::class)->prefix("/pengaturans")->group(function(){
    Route::put("/", "update");
    Route::get("/", "get");
    Route::post("/test-wa", "test_wa");
});

//ROLE
Route::controller(RoleController::class)->prefix("/roles")->group(function(){
    Route::post("/", "add");
    Route::put("/{id}", "update");
    Route::delete("/{id}", "delete");
    Route::get("/", "gets");
    Route::get("/{id}", "get");
});

//USER
Route::controller(UserController::class)->prefix("/users")->group(function(){
    Route::post("/", "add");
    Route::put("/{id}", "update");
    Route::put("/role/{id}", "update_role");
    Route::put("/actions/sync_master_data", "sync_master_data");
    Route::delete("/{id}", "delete");
    Route::get("/", "gets");
    Route::get("/{id}", "get");
});

//PINJAM MOBIL
Route::controller(PinjamMobilController::class)->prefix("/pinjam_mobils")->group(function(){
    Route::post("/", "add");
    Route::put("/{id}", "update");
    Route::put("/actions/update_status/{id}", "update_status");
    Route::put("/actions/pilih_mobil/{id}", "pilih_mobil");
    Route::put("/actions/kondisi_awal/{id}", "update_kondisi_awal");
    Route::put("/actions/selesai/{id}", "selesai");
    Route::delete("/{id}", "delete");
    Route::get("/", "gets");
    Route::get("/{id}", "get");
});