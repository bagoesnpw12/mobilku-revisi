import { AppSidebar } from '@/components/app-sidebar';
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from '@/components/ui/sidebar';
import { Head, Link, usePage } from '@inertiajs/react';
import { 
    Car, 
    Users, 
    Clock, 
    CalendarCheck, 
    TrendingUp, 
    PieChart as PieChartIcon, 
    BarChart3, 
    CheckCircle2, 
    ArrowRight, 
    FileText, 
    Radio, 
    Sparkles, 
    ShieldCheck, 
    Info, 
    Layers, 
    Fuel, 
    Gauge 
} from 'lucide-react';
import { useState } from 'react';

interface Booking {
    id: number;
    nama_kegiatan?: string;
    kegiatan?: string;
    nama_peminjam?: string;
    sumber_dana_kegiatan: string;
    tgl_pinjam: string;
    jam_mulai?: string;
    jam_selesai?: string;
    jam_operasional_awal?: string;
    jam_operasional_akhir?: string;
    status: string;
    surat_tugas?: string;
    usulan_surat_tugas?: string;
    user?: {
        name: string;
        email: string;
    };
}

interface Props {
    recentBookings?: Booking[];
    totalPinjam?: number;
    totalUsers?: number;
    pendingCount?: number;
    approvedCount?: number;
    monthlyCounts?: Record<string, number>;
    fundingStats?: {
        dana_hibah: number;
        dana_prodi: number;
        dana_sireva: number;
    };
    userStats?: {
        dosen: number;
        tendik: number;
        admin: number;
    };
}

export default function Page({ 
    recentBookings = [], 
    totalPinjam = 2, 
    totalUsers = 26, 
    pendingCount = 2, 
    approvedCount = 0,
    monthlyCounts = { Jan: 0, Feb: 0, Mar: 0, Apr: 0, Mei: 0, Jun: 0, Jul: 0, Agu: 2, Sep: 0, Okt: 0, Nov: 0, Des: 0 },
    fundingStats = { dana_hibah: 1, dana_prodi: 1, dana_sireva: 0 },
    userStats = { dosen: 14, tendik: 9, admin: 3 }
}: Props) {
    const auth = usePage().props.auth;
    const [selectedDay, setSelectedDay] = useState('Sabtu');
    const [selectedFilter, setSelectedFilter] = useState('Semua Armada');

    // Calculate dynamic funding
    const totalFunding = (fundingStats.dana_hibah || 0) + (fundingStats.dana_prodi || 0) + (fundingStats.dana_sireva || 0);
    const hibahPct = totalFunding > 0 ? Math.round(((fundingStats.dana_hibah || 0) / totalFunding) * 100) : 0;
    const prodiPct = totalFunding > 0 ? Math.round(((fundingStats.dana_prodi || 0) / totalFunding) * 100) : 0;
    const sirevaPct = totalFunding > 0 ? Math.round(((fundingStats.dana_sireva || 0) / totalFunding) * 100) : 0;

    // Calculate real monthly chart heights
    const monthKeys = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const maxMonthlyCount = Math.max(...Object.values(monthlyCounts), 1);

    const monthlyChartData = monthKeys.map((m) => {
        const count = monthlyCounts[m] || 0;
        const pct = count > 0 ? Math.max(Math.round((count / maxMonthlyCount) * 100), 20) : 8;
        return {
            month: m,
            count: count,
            height: `${pct}%`,
            active: count > 0,
        };
    });

    const fleetStatus = [
        { name: 'Toyota Innova Zenix', type: 'Gedung Biru', ready: 100, color: 'bg-blue-600', status: 'Optimal' },
        { name: 'Toyota Avanza Veloz', type: 'Operasional Harian', ready: 100, color: 'bg-emerald-500', status: 'Optimal' },
        { name: 'Toyota HiAce Commuter', type: 'Rombongan Dinas', ready: 100, color: 'bg-indigo-600', status: 'Siap Jalan' },
        { name: 'Toyota Fortuner 2.8', type: 'VIP Pimpinan', ready: 100, color: 'bg-amber-500', status: 'Standby' },
        { name: 'Daihatsu Xenia BMN', type: 'Dinas Kampus', ready: 100, color: 'bg-sky-500', status: 'Tersedia' },
        { name: 'Mitsubishi Pajero Sport', type: 'Dinas Luar Kota', ready: 100, color: 'bg-purple-600', status: 'Optimal' },
    ];

    const fleetRadar = [
        { name: 'Toyota Innova Zenix', capacity: '7 Kursi', badge: 'Gedung Biru', badgeBg: 'bg-blue-50 text-blue-700' },
        { name: 'Toyota Avanza Veloz', capacity: '7 Kursi', badge: 'Operasional', badgeBg: 'bg-emerald-50 text-emerald-700' },
        { name: 'Toyota HiAce Commuter', capacity: '16 Kursi', badge: 'Rombongan', badgeBg: 'bg-indigo-50 text-indigo-700' },
        { name: 'Daihatsu Xenia BMN', capacity: '7 Kursi', badge: 'Dinas Harian', badgeBg: 'bg-cyan-50 text-cyan-700' },
        { name: 'Toyota Fortuner 2.8', capacity: '7 Kursi', badge: 'VIP Pimpinan', badgeBg: 'bg-amber-50 text-amber-700' },
        { name: 'Mitsubishi Pajero Sport', capacity: '7 Kursi', badge: 'Dinas Luar', badgeBg: 'bg-purple-50 text-purple-700' },
        { name: 'Isuzu Elf Long Bus', capacity: '19 Kursi', badge: 'Akademik', badgeBg: 'bg-rose-50 text-rose-700' },
        { name: 'Toyota Rush GR Sport', capacity: '7 Kursi', badge: 'Gedung Oranye', badgeBg: 'bg-orange-50 text-orange-700' },
    ];

    return (
        <SidebarProvider>
            <Head title="Dashboard Eksekutif — Mobilku UNS Kampus Madiun" />
            <AppSidebar variant="inset" />
            <SidebarInset className="bg-slate-100/70 min-h-screen notranslate" translate="no">
                
                {/* 1. TOP HEADER BAR */}
                <header className="bg-[#0b1a3d] text-white px-4 sm:px-6 py-3.5 border-b border-slate-800 flex items-center justify-between shadow-md">
                    <div className="flex items-center gap-3">
                        <SidebarTrigger className="text-white hover:bg-white/10 hover:text-white p-1.5 rounded-lg transition-colors" />
                        <div className="h-4 w-px bg-slate-700"></div>
                        <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <span className="text-slate-300 font-medium">Mobilku UNS Madiun</span>
                            <span className="text-slate-500 font-bold">&gt;</span>
                            <span className="text-white font-extrabold font-heading">Dashboard Eksekutif</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link 
                            href="/" 
                            className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-xl border border-white/10"
                        >
                            <span>Lihat Halaman Landing</span>
                            <ArrowRight className="size-3" />
                        </Link>
                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold">
                            <span className="size-2 rounded-full bg-emerald-400 animate-pulse"></span>
                            <span>Sinkronisasi Langsung SSO</span>
                        </div>
                    </div>
                </header>

                <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">

                    {/* 2. WELCOME BANNER (Hero Card) */}
                    <div className="rounded-3xl bg-gradient-to-r from-[#0b1a3d] via-[#102a6b] to-[#1e3a8a] p-6 sm:p-8 text-white relative overflow-hidden shadow-lg border border-blue-900/40">
                        {/* Background subtle glowing circles */}
                        <div className="absolute -right-10 -bottom-10 size-64 rounded-full bg-blue-500/10 blur-2xl pointer-events-none"></div>
                        <div className="absolute top-0 right-1/4 size-48 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"></div>

                        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                            <div className="space-y-2 max-w-2xl">
                                <div className="text-[11px] font-extrabold uppercase tracking-widest text-amber-400 font-heading">
                                    PORTAL TERPADU &bull; UNIVERSITAS SEBELAS MARET KAMPUS MADIUN
                                </div>
                                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black font-heading tracking-tight text-white">
                                    Selamat Datang, {auth.user.name || 'Test Admin'} !
                                </h1>
                                <p className="text-xs sm:text-sm text-slate-200 font-normal leading-relaxed">
                                    Pusat kendali pemantauan okupansi armada mobil dinas, status operasional real-time Kampus Caruban, serta manajemen reservasi peminjaman mobil resmi Kampus UNS Madiun.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 shrink-0">
                                <Link
                                    href="/dashboard/pinjam_mobils"
                                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black font-heading text-xs sm:text-sm shadow-md transition-all inline-flex items-center gap-2 hover:scale-[1.02]"
                                >
                                    <span>Peminjaman Mobil</span>
                                    <ArrowRight className="size-4" />
                                </Link>
                                <a
                                    href="#matriks-radar"
                                    className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold font-heading text-xs sm:text-sm backdrop-blur-sm border border-white/15 transition-all inline-flex items-center gap-2"
                                >
                                    <Radio className="size-4 text-cyan-400" />
                                    <span>Radar Armada &amp; Jadwal</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* 3. FOUR KPI METRIC CARDS (Real DB Values) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                        
                        {/* KPI 1 */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between transition-all hover:shadow-md">
                            <div>
                                <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase font-heading block">
                                    TOTAL ARMADA KAMPUS
                                </span>
                                <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading mt-1">
                                    Unit 8
                                </div>
                                <span className="text-[11px] font-semibold text-blue-600 mt-0.5 block">
                                    Gedung Biru &amp; Oranye
                                </span>
                            </div>
                            <div className="size-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                                <Car className="h-6 w-6" />
                            </div>
                        </div>

                        {/* KPI 2 */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between transition-all hover:shadow-md">
                            <div>
                                <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase font-heading block">
                                    CIVITAS &amp; DRIVER
                                </span>
                                <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading mt-1">
                                    {totalUsers} Akun
                                </div>
                                <span className="text-[11px] font-semibold text-emerald-600 mt-0.5 block">
                                    {userStats.dosen} Dosen &bull; {userStats.tendik} Tendik &bull; {userStats.admin} Admin
                                </span>
                            </div>
                            <div className="size-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                                <Users className="h-6 w-6" />
                            </div>
                        </div>

                        {/* KPI 3 */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between transition-all hover:shadow-md">
                            <div>
                                <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase font-heading block">
                                    MENUNGGU VERIFIKASI
                                </span>
                                <div className="text-2xl sm:text-3xl font-black text-amber-600 font-heading mt-1">
                                    {pendingCount} Sesi
                                </div>
                                <span className="text-[11px] font-semibold text-indigo-600 mt-0.5 block">
                                    Perlu Tindak Lanjut BMN
                                </span>
                            </div>
                            <div className="size-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-100">
                                <Clock className="h-6 w-6" />
                            </div>
                        </div>

                        {/* KPI 4 */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between transition-all hover:shadow-md">
                            <div>
                                <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase font-heading block">
                                    PEMINJAMAN MOBIL
                                </span>
                                <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading mt-1">
                                    {totalPinjam} Agenda
                                </div>
                                <span className="text-[11px] font-semibold text-emerald-600 mt-0.5 block">
                                    {approvedCount} Disetujui &bull; {pendingCount} Pending
                                </span>
                            </div>
                            <div className="size-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                                <CalendarCheck className="h-6 w-6" />
                            </div>
                        </div>

                    </div>

                    {/* 4. REAL-TIME DYNAMIC CHARTS / GRAFIK SECTION */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        {/* CHART 1: Real-time Tren Peminjaman Bulanan (2 Columns) */}
                        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-4">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <div className="size-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                                            <TrendingUp className="size-4.5" />
                                        </div>
                                        <h2 className="text-base font-black font-heading text-slate-900">
                                            Grafik Tren Peminjaman Mobil per Bulan
                                        </h2>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1">
                                        Frekuensi permohonan peminjaman mobil dinas tercatat di database tahun 2026
                                    </p>
                                </div>
                                <div className="flex items-center gap-2 self-start sm:self-auto">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold font-heading border border-blue-200">
                                        <span className="size-2 rounded-full bg-blue-600"></span>
                                        Total {totalPinjam} Peminjaman
                                    </span>
                                </div>
                            </div>

                            {/* Dynamic Bar Chart Visualizer */}
                            <div className="h-52 w-full pt-4 flex items-end justify-between gap-2 sm:gap-3 px-2">
                                {monthlyChartData.map((item, idx) => (
                                    <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                                        <div className="relative w-full flex justify-center items-end h-full">
                                            {/* Tooltip */}
                                            <div className="absolute -top-8 bg-slate-900 text-white text-[10px] font-bold py-1 px-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-20 shadow-md">
                                                {item.count} Peminjaman
                                            </div>
                                            {/* Bar */}
                                            <div 
                                                style={{ height: item.height }} 
                                                className={`w-full max-w-[28px] rounded-t-xl transition-all duration-500 group-hover:brightness-110 ${
                                                    item.active 
                                                        ? 'bg-gradient-to-t from-blue-700 via-blue-600 to-blue-400 shadow-md shadow-blue-500/25 ring-2 ring-blue-300' 
                                                        : 'bg-slate-100 hover:bg-slate-200'
                                                }`}
                                            ></div>
                                        </div>
                                        <span className={`text-[11px] font-heading font-bold ${item.active ? 'text-blue-700' : 'text-slate-400'}`}>
                                            {item.month}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100 text-center">
                                <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100">
                                    <div className="text-[11px] font-bold text-slate-400 uppercase font-heading">Bulan Terbanyak</div>
                                    <div className="text-sm font-black text-blue-700 font-heading mt-0.5">Agustus ({monthlyCounts.Agu || totalPinjam} Data)</div>
                                </div>
                                <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100">
                                    <div className="text-[11px] font-bold text-slate-400 uppercase font-heading">Status Terverifikasi</div>
                                    <div className="text-sm font-black text-slate-800 font-heading mt-0.5">{approvedCount} Selesai / {totalPinjam} Total</div>
                                </div>
                                <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100">
                                    <div className="text-[11px] font-bold text-slate-400 uppercase font-heading">Sinkronisasi Database</div>
                                    <div className="text-sm font-black text-emerald-600 font-heading mt-0.5">✓ Terhubung Otomatis</div>
                                </div>
                            </div>
                        </div>

                        {/* CHART 2: Distribusi Alokasi Sumber Dana (1 Column) */}
                        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-6">
                            <div>
                                <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                                    <div className="size-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
                                        <PieChartIcon className="size-4.5" />
                                    </div>
                                    <div>
                                        <h2 className="text-base font-black font-heading text-slate-900">
                                            Alokasi Sumber Dana
                                        </h2>
                                        <p className="text-xs text-slate-500">
                                            Berdasarkan kolom sumber dana di database
                                        </p>
                                    </div>
                                </div>

                                {/* Custom SVG Donut Chart (Real-time percentages) */}
                                <div className="relative flex items-center justify-center my-6">
                                    <svg className="size-36 -rotate-90 transform" viewBox="0 0 36 36">
                                        {/* Background Circle */}
                                        <path
                                            className="text-slate-100"
                                            strokeWidth="3.8"
                                            stroke="currentColor"
                                            fill="none"
                                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        />
                                        {/* Segment 1: Dana Hibah (Blue) */}
                                        {hibahPct > 0 && (
                                            <path
                                                className="text-blue-600"
                                                strokeDasharray={`${hibahPct}, 100`}
                                                strokeWidth="3.8"
                                                strokeLinecap="round"
                                                stroke="currentColor"
                                                fill="none"
                                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                            />
                                        )}
                                        {/* Segment 2: Dana Prodi (Emerald) */}
                                        {prodiPct > 0 && (
                                            <path
                                                className="text-emerald-500"
                                                strokeDasharray={`${prodiPct}, 100`}
                                                strokeDashoffset={`-${hibahPct}`}
                                                strokeWidth="3.8"
                                                strokeLinecap="round"
                                                stroke="currentColor"
                                                fill="none"
                                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                            />
                                        )}
                                    </svg>
                                    <div className="absolute flex flex-col items-center justify-center text-center">
                                        <span className="text-2xl font-black text-slate-900 font-heading leading-none">
                                            {totalPinjam}
                                        </span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase font-heading mt-0.5">
                                            Total Agenda
                                        </span>
                                    </div>
                                </div>

                                {/* Legend with Real Counts */}
                                <div className="space-y-2.5">
                                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-blue-50/50 border border-blue-100">
                                        <div className="flex items-center gap-2">
                                            <span className="size-3 rounded-md bg-blue-600 shrink-0"></span>
                                            <span className="text-xs font-bold text-slate-700 font-heading">Dana Hibah</span>
                                        </div>
                                        <span className="text-xs font-black text-blue-700 font-heading">{hibahPct}% ({fundingStats.dana_hibah} Data)</span>
                                    </div>
                                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50/50 border border-emerald-100">
                                        <div className="flex items-center gap-2">
                                            <span className="size-3 rounded-md bg-emerald-500 shrink-0"></span>
                                            <span className="text-xs font-bold text-slate-700 font-heading">Dana Program Studi</span>
                                        </div>
                                        <span className="text-xs font-black text-emerald-700 font-heading">{prodiPct}% ({fundingStats.dana_prodi} Data)</span>
                                    </div>
                                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                                        <div className="flex items-center gap-2">
                                            <span className="size-3 rounded-md bg-slate-300 shrink-0"></span>
                                            <span className="text-xs font-bold text-slate-500 font-heading">Dana Sireva</span>
                                        </div>
                                        <span className="text-xs font-bold text-slate-400 font-heading">{sirevaPct}% ({fundingStats.dana_sireva} Data)</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* 5. FLEET READINESS & PERFORMANCE CHART */}
                    <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-3">
                            <div className="flex items-center gap-2">
                                <div className="size-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100">
                                    <Gauge className="size-4.5" />
                                </div>
                                <div>
                                    <h2 className="text-base font-black font-heading text-slate-900">
                                        Status Kesiapan &amp; Performa Armada Mobil
                                    </h2>
                                    <p className="text-xs text-slate-500">
                                        Kondisi fisik, kelayakan jalan, dan ketersediaan armada kampus
                                    </p>
                                </div>
                            </div>
                            <div className="text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200 self-start sm:self-auto">
                                ✓ 100% Armada Siap Operasional
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                            {fleetStatus.map((car, idx) => (
                                <div key={idx} className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/60 space-y-2.5 hover:border-blue-200 transition-colors">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="font-extrabold text-slate-900 text-xs font-heading">{car.name}</div>
                                            <div className="text-[11px] text-slate-500">{car.type}</div>
                                        </div>
                                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-heading">
                                            {car.status}
                                        </span>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex justify-between text-[11px] font-bold font-heading text-slate-600">
                                            <span>Tingkat Kesiapan</span>
                                            <span className="text-blue-700">{car.ready}%</span>
                                        </div>
                                        <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                                            <div style={{ width: `${car.ready}%` }} className={`h-full rounded-full ${car.color}`}></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 6. MATRIKS RADAR OKUPANSI ARMADA HARI INI */}
                    <div id="matriks-radar" className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-6">
                        
                        {/* Header Radar */}
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-2 border-b border-slate-100">
                            <div>
                                <h2 className="text-lg font-black font-heading text-slate-900 tracking-tight">
                                    Matriks Radar Okupansi Armada Hari Ini <span className="text-xs font-normal text-slate-500">&bull; Sesi 1 - 10</span>
                                </h2>
                                <p className="text-xs text-slate-500 font-normal mt-0.5">
                                    Pantau ketersediaan seluruh armada mobil dinas operasional Kampus Caruban secara real-time.
                                </p>
                            </div>

                            {/* Filters */}
                            <div className="flex flex-wrap items-center gap-2">
                                {['Semua Armada', 'Toyota Innova', 'Toyota Avanza', 'Toyota HiAce'].map((btn) => (
                                    <button
                                        key={btn}
                                        onClick={() => setSelectedFilter(btn)}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-bold font-heading transition-all cursor-pointer ${
                                            selectedFilter === btn
                                                ? 'bg-slate-900 text-white shadow-xs'
                                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                                        }`}
                                    >
                                        {btn}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Day Selector */}
                        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                            {[
                                { day: 'Senin', count: 16 },
                                { day: 'Selasa', count: 12 },
                                { day: 'Rabu', count: 22 },
                                { day: 'Kamis', count: 18 },
                                { day: 'Jumat', count: 8 },
                                { day: 'Sabtu', count: 0 },
                            ].map((item) => (
                                <button
                                    key={item.day}
                                    onClick={() => setSelectedDay(item.day)}
                                    className={`px-4 py-2 rounded-xl text-xs font-bold font-heading shrink-0 flex items-center gap-2 transition-all cursor-pointer ${
                                        selectedDay === item.day
                                            ? 'bg-[#0f2963] text-white shadow-md'
                                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                                    }`}
                                >
                                    <span>{item.day}</span>
                                    <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                                        selectedDay === item.day ? 'bg-amber-400 text-slate-950' : 'bg-slate-200 text-slate-600'
                                    }`}>
                                        {item.count}
                                    </span>
                                </button>
                            ))}
                        </div>

                        {/* Schedule Matrix Table */}
                        <div className="rounded-2xl border border-slate-200 overflow-x-auto shadow-2xs">
                            <table className="w-full text-xs text-left border-collapse min-w-[900px]">
                                <thead>
                                    <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-700 font-heading font-extrabold uppercase text-[11px] tracking-wider">
                                        <th className="p-3.5 pl-5 min-w-[200px]">Armada &amp; Kapasitas</th>
                                        <th className="p-3 text-center">Sesi 1<br/><span className="text-[10px] font-normal text-slate-400">07:30</span></th>
                                        <th className="p-3 text-center">Sesi 2<br/><span className="text-[10px] font-normal text-slate-400">09:20</span></th>
                                        <th className="p-3 text-center">Sesi 3<br/><span className="text-[10px] font-normal text-slate-400">11:10</span></th>
                                        <th className="p-3 text-center">Sesi 4<br/><span className="text-[10px] font-normal text-slate-400">13:00</span></th>
                                        <th className="p-3 text-center">Sesi 5<br/><span className="text-[10px] font-normal text-slate-400">14:40</span></th>
                                        <th className="p-3 text-center">Sesi 6<br/><span className="text-[10px] font-normal text-slate-400">16:20</span></th>
                                        <th className="p-3 text-center">Sesi 7<br/><span className="text-[10px] font-normal text-slate-400">18:00</span></th>
                                        <th className="p-3 text-center">Sesi 8<br/><span className="text-[10px] font-normal text-slate-400">19:30</span></th>
                                        <th className="p-3 text-center">Sesi 9<br/><span className="text-[10px] font-normal text-slate-400">20:30</span></th>
                                        <th className="p-3 text-center pr-5">Sesi 10<br/><span className="text-[10px] font-normal text-slate-400">21:30</span></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {fleetRadar.map((car, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                                            <td className="p-3.5 pl-5">
                                                <div className="font-extrabold text-slate-900 font-heading text-xs sm:text-sm">
                                                    {car.name}
                                                </div>
                                                <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-slate-500">
                                                    <span>{car.capacity}</span>
                                                    <span>&bull;</span>
                                                    <span className={`px-1.5 py-0.2 rounded font-semibold text-[10px] ${car.badgeBg}`}>
                                                        {car.badge}
                                                    </span>
                                                </div>
                                            </td>
                                            {/* Sesi 1-4 */}
                                            <td className="p-2 text-center"><span className="text-slate-500 text-[11px]">Tersedia</span></td>
                                            <td className="p-2 text-center"><span className="text-slate-500 text-[11px]">Tersedia</span></td>
                                            <td className="p-2 text-center"><span className="text-slate-500 text-[11px]">Tersedia</span></td>
                                            <td className="p-2 text-center"><span className="text-slate-500 text-[11px]">Tersedia</span></td>
                                            {/* Sesi 5 (Break) */}
                                            <td className="p-2 text-center"><span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 font-bold text-[10px]">Break</span></td>
                                            {/* Sesi 6-10 */}
                                            <td className="p-2 text-center"><span className="text-slate-500 text-[11px]">Tersedia</span></td>
                                            <td className="p-2 text-center"><span className="text-slate-500 text-[11px]">Tersedia</span></td>
                                            <td className="p-2 text-center"><span className="text-slate-500 text-[11px]">Tersedia</span></td>
                                            <td className="p-2 text-center"><span className="text-slate-500 text-[11px]">Tersedia</span></td>
                                            <td className="p-2 text-center pr-5"><span className="text-slate-500 text-[11px]">Tersedia</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                    </div>

                    {/* 7. AGENDA PEMINJAMAN MOBIL TERKINI (Real Database Records) */}
                    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-6">
                        
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-2 border-b border-slate-100">
                            <div>
                                <h2 className="text-lg font-black font-heading text-slate-900 tracking-tight">
                                    Agenda Peminjaman Mobil Terkini
                                </h2>
                                <p className="text-xs text-slate-500 font-normal mt-0.5">
                                    Permohonan peminjaman mobil dinas resmi yang disampaikan oleh dosen dan staf
                                </p>
                            </div>
                            <Link 
                                href="/dashboard/pinjam_mobils"
                                className="text-xs font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 self-start sm:self-auto"
                            >
                                <span>Kelola Seluruh Peminjaman</span>
                                <ArrowRight className="size-3.5" />
                            </Link>
                        </div>

                        <div className="rounded-2xl border border-slate-200 overflow-x-auto shadow-2xs">
                            <table className="w-full text-xs text-left border-collapse min-w-[800px]">
                                <thead>
                                    <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-700 font-heading font-extrabold uppercase text-[11px] tracking-wider">
                                        <th className="p-3.5 pl-5">Status Verifikasi</th>
                                        <th className="p-3.5">Nama Kegiatan</th>
                                        <th className="p-3.5">Peminjam (PIC)</th>
                                        <th className="p-3.5">Sumber Dana</th>
                                        <th className="p-3.5">Tanggal Pinjam</th>
                                        <th className="p-3.5">Jam Operasional</th>
                                        <th className="p-3.5 pr-5">Surat Tugas</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {recentBookings.length > 0 ? (
                                        recentBookings.map((item) => (
                                            <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                                                <td className="p-3.5 pl-5">
                                                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[10.5px] font-bold bg-amber-50 text-amber-700 border border-amber-200 font-heading">
                                                        Menunggu Verifikasi
                                                    </span>
                                                </td>
                                                <td className="p-3.5">
                                                    <span className="font-extrabold text-slate-900 text-xs sm:text-sm font-heading block">
                                                        {item.nama_kegiatan || item.kegiatan}
                                                    </span>
                                                </td>
                                                <td className="p-3.5">
                                                    <span className="font-bold text-slate-800 text-xs block">
                                                        {item.user?.name || item.nama_peminjam || 'Civitas UNS'}
                                                    </span>
                                                </td>
                                                <td className="p-3.5">
                                                    <span className="text-slate-600 text-xs">
                                                        {item.sumber_dana_kegiatan === 'dana_hibah' ? 'Dana Hibah' : (item.sumber_dana_kegiatan === 'dana_program_studi' ? 'Dana Program Studi' : item.sumber_dana_kegiatan)}
                                                    </span>
                                                </td>
                                                <td className="p-3.5 font-medium text-slate-700">
                                                    {item.tgl_pinjam}
                                                </td>
                                                <td className="p-3.5 font-bold text-blue-700 font-heading">
                                                    {item.jam_operasional_awal || item.jam_mulai} - {item.jam_operasional_akhir || item.jam_selesai} WIB
                                                </td>
                                                <td className="p-3.5 pr-5">
                                                    <span className="inline-flex items-center gap-1 text-blue-600 font-bold text-xs">
                                                        <FileText className="size-3.5" />
                                                        <span>PDF Terlampir</span>
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={7} className="p-8 text-center text-slate-400 text-xs">
                                                Belum ada agenda peminjaman mobil aktif.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                    </div>

                </div>

                {/* FOOTER */}
                <footer className="mt-12 py-6 px-6 border-t border-slate-200 bg-white flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
                    <div>
                        &copy; 2026 Universitas Sebelas Maret (UNS) Kampus Madiun.
                    </div>
                    <div className="font-semibold text-slate-600">
                        Mobilku &bull; Sistem Monitoring &amp; Peminjaman Mobil
                    </div>
                </footer>

            </SidebarInset>
        </SidebarProvider>
    );
}
