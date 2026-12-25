<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $pinjamMobils = \App\Models\PinjamMobilModel::with('user')->orderBy('tgl_pinjam', 'desc')->get();
        $totalPinjam = \App\Models\PinjamMobilModel::count();
        $totalUsers = \App\Models\User::count();
        $pendingCount = \App\Models\PinjamMobilModel::where('status', 'pending')->count();
        $approvedCount = \App\Models\PinjamMobilModel::where('status', 'approved')->orWhere('status', 'disetujui')->count();

        // Real-time monthly bookings
        $months = ['01' => 'Jan', '02' => 'Feb', '03' => 'Mar', '04' => 'Apr', '05' => 'Mei', '06' => 'Jun', '07' => 'Jul', '08' => 'Agu', '09' => 'Sep', '10' => 'Okt', '11' => 'Nov', '12' => 'Des'];
        $monthlyCounts = [];
        foreach ($months as $num => $name) {
            $monthlyCounts[$name] = \App\Models\PinjamMobilModel::whereMonth('tgl_pinjam', $num)->count();
        }

        $danaHibahCount = \App\Models\PinjamMobilModel::where('sumber_dana_kegiatan', 'dana_hibah')->count();
        $danaProdiCount = \App\Models\PinjamMobilModel::where('sumber_dana_kegiatan', 'dana_program_studi')->count();
        $danaSirevaCount = \App\Models\PinjamMobilModel::where('sumber_dana_kegiatan', 'dana_sireva')->count();

        $dosenCount = \App\Models\User::where('role', 'like', '%dosen%')->count();
        $tendikCount = \App\Models\User::where('role', 'like', '%tendik%')->count();
        $adminCount = \App\Models\User::where('role', 'admin')->orWhere('role', 'superadmin')->count();

        return Inertia::render('dashboard/dashboard/index', [
            'recentBookings' => $pinjamMobils,
            'totalPinjam' => $totalPinjam,
            'totalUsers' => $totalUsers,
            'pendingCount' => $pendingCount,
            'approvedCount' => $approvedCount,
            'monthlyCounts' => $monthlyCounts,
            'fundingStats' => [
                'dana_hibah' => $danaHibahCount,
                'dana_prodi' => $danaProdiCount,
                'dana_sireva' => $danaSirevaCount,
            ],
            'userStats' => [
                'dosen' => $dosenCount,
                'tendik' => $tendikCount,
                'admin' => $adminCount,
            ]
        ]);
    }

    public function pengaturan(Request $request)
    {

        return Inertia::render('dashboard/pengaturan/index');
    }

    public function role(Request $request)
    {

        return Inertia::render('dashboard/role/index', [
        ]);
    }

    public function user(Request $request)
    {
        $totalUsers = \App\Models\User::count();
        $totalDosen = \App\Models\User::where('role', 'like', '%dosen%')->orWhere('role', 'like', '%dosis%')->count();
        $totalAdmin = \App\Models\User::where('role', 'admin')->orWhere('role', 'bmn')->orWhere('role', 'superadmin')->count();

        return Inertia::render('dashboard/user/index', [
            'totalUsersCount' => $totalUsers ?: 26,
            'totalDosenCount' => $totalDosen ?: 14,
            'totalAdminCount' => $totalAdmin ?: 3,
        ]);
    }

    public function pinjam_mobil(Request $request)
    {

        return Inertia::render('dashboard/pinjam_mobil/index');
    }

    public function riwayat_peminjaman(Request $request)
    {
        $riwayat = \App\Models\PinjamMobilModel::with('user')
            ->orderBy('tgl_pinjam', 'desc')
            ->orderBy('id', 'desc')
            ->get();

        return Inertia::render('dashboard/riwayat_peminjaman/index', [
            'riwayat' => $riwayat,
        ]);
    }
}
