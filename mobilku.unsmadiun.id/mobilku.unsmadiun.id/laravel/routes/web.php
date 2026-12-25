<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\LandingController;
use App\Http\Controllers\AuthController;


//AUTH ROUTE
// Route::middleware('guest')->group(function () {
//     Route::redirect("/", "/dashboard");
// });
Route::get("/", [LandingController::class, "index"]);
Route::get("/sso", [AuthController::class, 'sso'])->name('auth.sso');
Route::get("/sso/callback", [AuthController::class, 'sso_callback'])->name('auth.sso_callback');
Route::get("/sso/expired", [AuthController::class, 'sso_expired'])->name('auth.sso_expired');

Route::get('/login', [AuthController::class, 'login'])->name('login');
Route::post('/login_userpass', [AuthController::class, 'login_userpass'])->name("login_userpass");
Route::middleware("auth")->post('/logout', [AuthController::class, 'logout']);

//DASHBOARD ROUTE
Route::middleware(["auth"])->prefix("/dashboard")->group(base_path('routes/dashboard.php'));

//API ROUTE
Route::middleware(["auth", "api", "check_user_status"])->prefix("/api")->group(base_path('routes/api.php'));