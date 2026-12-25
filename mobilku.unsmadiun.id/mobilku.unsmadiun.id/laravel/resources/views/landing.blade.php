<!DOCTYPE html>
<html lang="id" class="scroll-smooth notranslate" translate="no">
<head>
    <meta charset="utf-8">
    <meta name="google" content="notranslate">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Mobilku UNS Madiun - Sistem Monitoring & Reservasi Mobil Dinas Operasional Universitas Sebelas Maret Kampus Caruban Madiun.">
    <title>{{ $pengaturan['hero_title'] ?? 'Reservasi Cerdas & Bebas Bentrok' }} — Mobilku UNS Kampus Madiun</title>

    <link rel="icon" href="/images/logo/uns_logo.png" sizes="any">
    <link rel="apple-touch-icon" href="/images/logo/uns_logo.png">

    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Montserrat:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">

    <!-- Tailwind CSS Script & Custom Tokens -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        uns: {
                            blue: '#2F73F2',
                            darkblue: '#1E40AF',
                            navy: '#081738',
                            midnight: '#060D1A',
                            darkmode: '#0B1528',
                            gold: '#F59E0B',
                            amber: '#D97706',
                            emerald: '#10B981',
                            teal: '#0D9488',
                            lightgrey: '#547593',
                        }
                    },
                    fontFamily: {
                        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
                        heading: ['Montserrat', 'Plus Jakarta Sans', 'sans-serif'],
                    }
                }
            }
        }
    </script>

    @if(env('APP_BUILD_MODE', 'local')=="hosting")
        {{ Vite::useBuildDirectory('../../build') }}
    @endif

    @vite("resources/css/landing.css")
    <link rel="stylesheet" href="https://unpkg.com/aos@next/dist/aos.css" />

    <style>
        body {
            font-family: 'Inter', 'Plus Jakarta Sans', sans-serif;
            color: #334155;
            background-color: #f8fafc;
        }
        h1, h2, h3, h4, h5, h6 {
            font-family: 'Montserrat', sans-serif;
        }
    </style>
</head>
<body class="bg-slate-50 text-slate-700 antialiased selection:bg-blue-600 selection:text-white">

    <!-- 0. TOP UTILITY BAR -->
    <div class="bg-[#081738] text-white text-xs py-2 border-b border-slate-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
            <div class="flex items-center gap-2 text-[11px] text-slate-300 font-medium">
                <span class="size-2 rounded-full bg-emerald-400"></span>
                <span>Portal Resmi Pengelolaan & Peminjaman Kendaraan Dinas Kampus Madiun</span>
            </div>
            <div class="flex flex-wrap items-center gap-4 text-[11px]">
                <div class="flex items-center gap-1.5 text-slate-300 font-medium">
                    <svg class="w-3.5 h-3.5 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    <span>Caruban, Kab. Madiun</span>
                </div>
                <div class="flex items-center gap-1.5 text-slate-300 font-medium">
                    <svg class="w-3.5 h-3.5 text-blue-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    <span>Pelayanan: 07.30 - 16.30 WIB</span>
                </div>
                <span class="text-slate-600 hidden md:inline">|</span>
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-blue-500/30 bg-blue-950/70 text-[11px] shadow-xs">
                    <svg class="w-3.5 h-3.5 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                    <div id="live-top-clock" class="flex items-center gap-1.5 font-medium">
                        <span class="text-amber-400 font-semibold">{{ \Carbon\Carbon::now()->translatedFormat('l, d F Y') }}</span>
                        <span class="text-amber-400">&bull;</span>
                        <span class="text-white font-mono font-medium">{{ \Carbon\Carbon::now()->format('H.i.s') }} WIB</span>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- 1. MAIN NAVIGATION NAVBAR (Clean layout, No overlap, Official UNS Logo) -->
    <header id="header" class="sticky top-0 inset-x-0 z-50 bg-white border-b border-slate-200 shadow-xs">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-20">
                
                <!-- Brand Container: Official UNS Logo + Mobilku Emblem Logo -->
                <a href="/" class="flex items-center gap-2.5 shrink-0">
                    <img
                        alt="Logo Universitas Sebelas Maret"
                        loading="lazy"
                        width="44"
                        height="44"
                        class="h-11 w-11 object-contain"
                        src="/images/logo/uns_logo.png"
                        onerror="this.onerror=null; this.src='/logo.png';"
                    />
                    <div class="h-8 w-px bg-slate-300"></div>
                    <img
                        alt="Logo Mobilku UNS Madiun"
                        loading="lazy"
                        width="44"
                        height="44"
                        class="h-10 w-10 rounded-xl object-contain shadow-2xs border border-slate-100"
                        src="/images/logo/mobilku_logo.png"
                    />
                    <div class="hidden sm:flex flex-col pl-1">
                        <span class="text-xs font-heading font-extrabold text-slate-900 tracking-tight leading-tight uppercase">MOBILKU</span>
                        <span class="text-[10.5px] text-slate-500 font-semibold">UNS KAMPUS MADIUN</span>
                    </div>
                </a>

                <!-- Desktop Navigation Menu (Clear gap, No overlapping text) -->
                <nav class="hidden lg:flex items-center gap-7 text-sm font-semibold font-heading text-slate-700">
                    <a href="#beranda" class="hover:text-blue-600 transition-colors py-2">Beranda</a>
                    <a href="#alur" class="hover:text-blue-600 transition-colors py-2">Fitur Layanan</a>
                    <a href="#data-pinjam" class="hover:text-blue-600 transition-colors py-2">Armada Radar</a>
                    <a href="#alur" class="hover:text-blue-600 transition-colors py-2">SOP Alur</a>
                    <a href="#kontak" class="hover:text-blue-600 transition-colors py-2">Kontak</a>
                </nav>

                <!-- Action Button CTA -->
                <div class="flex items-center gap-2.5 shrink-0">
                    <a
                        href="/login"
                        translate="no"
                        class="notranslate px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-heading font-bold shadow-sm transition-all inline-flex items-center gap-2"
                    >
                        <span class="notranslate" translate="no">Login Dashboard</span>
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                    </a>
                    
                    <!-- Mobile Hamburger Button -->
                    <button id="mobile-menu-btn" type="button" aria-label="Toggle menu" class="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
                    </button>
                </div>

            </div>
        </div>

        <!-- Mobile Drawer Menu -->
        <div id="mobile-menu" class="hidden lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-xl">
            <a href="#beranda" class="block px-3 py-2 rounded-lg text-sm font-heading font-bold text-slate-800 hover:bg-slate-100">Beranda</a>
            <a href="#alur" class="block px-3 py-2 rounded-lg text-sm font-heading font-bold text-slate-800 hover:bg-slate-100">Fitur Layanan</a>
            <a href="#data-pinjam" class="block px-3 py-2 rounded-lg text-sm font-heading font-bold text-slate-800 hover:bg-slate-100">Armada Radar</a>
            <a href="#alur" class="block px-3 py-2 rounded-lg text-sm font-heading font-bold text-slate-800 hover:bg-slate-100">SOP Alur</a>
            <a href="#kontak" class="block px-3 py-2 rounded-lg text-sm font-heading font-bold text-slate-800 hover:bg-slate-100">Kontak</a>
            <div class="pt-2 border-t border-slate-100">
                <a href="/login" class="w-full text-center block px-4 py-3 rounded-xl bg-blue-600 text-white font-heading font-bold text-sm">Login Dashboard</a>
            </div>
        </div>
    </header>

    <!-- 2. HERO SECTION: 3-SLIDE INTERACTIVE FULL-SCREEN CAROUSEL -->
    <section id="beranda" class="relative text-white min-h-[640px] lg:min-h-[720px] flex items-center overflow-hidden border-b border-slate-800 select-none">
        
        <!-- Background Image Slides with Smooth Fade -->
        <div class="absolute inset-0 z-0 overflow-hidden">
            <!-- Slide 1 BG: Foto Asli Gerbang Utama UNS Kampus Caruban-Madiun -->
            <div class="hero-bg-slide absolute inset-0 bg-cover bg-center transition-opacity duration-1000 opacity-100 scale-105 transition-transform duration-[10000ms]" style="background-image: url('/images/banner/uns_caruban_gate_original.png');"></div>
            <!-- Slide 2 BG -->
            <div class="hero-bg-slide absolute inset-0 bg-cover bg-center transition-opacity duration-1000 opacity-0 scale-100 transition-transform duration-[10000ms]" style="background-image: url('/images/banner/hero_slide2.jpg');"></div>
            <!-- Slide 3 BG -->
            <div class="hero-bg-slide absolute inset-0 bg-cover bg-center transition-opacity duration-1000 opacity-0 scale-100 transition-transform duration-[10000ms]" style="background-image: url('/images/banner/hero_slide3.jpg');"></div>
            
            <!-- Dark Navy Multi-Layer Gradient Overlays -->
            <div class="absolute inset-0 bg-gradient-to-r from-[#060D1A]/95 via-[#081738]/85 to-[#081738]/60"></div>
            <div class="absolute inset-0 bg-gradient-to-t from-[#060D1A] via-transparent to-[#060D1A]/50"></div>
            <!-- Subtle Dot Grid Mesh Texture Overlay -->
            <div class="absolute inset-0 bg-[radial-gradient(#ffffff12_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
        </div>

        <!-- Carousel Content Container -->
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-16 pb-20 lg:pt-20 lg:pb-24 flex flex-col justify-between min-h-[600px] lg:min-h-[660px]">
            
            <!-- Slide Content Area -->
            <div class="relative min-h-[380px] sm:min-h-[360px] flex items-center">
                
                <!-- Slide 1 Content -->
                <div class="hero-content-slide transition-all duration-700 opacity-100 translate-y-0 w-full max-w-3xl space-y-6 text-left">
                    <div class="text-xs font-heading font-bold tracking-widest text-amber-400 uppercase flex items-center gap-2" data-aos="fade-right">
                        <span class="inline-block size-2 rounded-xs bg-amber-400"></span>
                        <span>UNIVERSITAS SEBELAS MARET &bull; KAMPUS CARUBAN MADIUN</span>
                    </div>
                    <h1 class="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white leading-tight tracking-tight">
                        Mobilku Apps UNS<br>Madiun
                    </h1>
                    <p class="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-normal">
                        Layanan Terpadu Civitas Akademika & Tenaga Kependidikan Untuk Memantau Ketersediaan Armada, Rekapitulasi Bahan Bakar (BBM), Serta Alur Pengajuan Peminjaman Mobil Dinas Operasional Kampus Madiun.
                    </p>
                    <div class="flex flex-wrap items-center gap-4 pt-2">
                        <a href="/dashboard/pinjam_mobils" class="px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-heading font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02]">
                            <span>AJUKAN PINJAM SEKARANG</span>
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                        </a>
                        <a href="#data-pinjam" class="px-7 py-3.5 rounded-xl border border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-white font-heading font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-all">
                            <span>PANTAU JADWAL OPERASIONAL</span>
                        </a>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 max-w-xl">
                        <div class="flex items-center gap-3.5 p-3.5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xs">
                            <div class="size-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-400/30 shrink-0">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                            </div>
                            <div class="text-left">
                                <span class="text-xs font-heading font-extrabold text-white block">0 Kendala Kampus</span>
                                <span class="text-[11px] text-slate-400 font-medium">Sinkronisasi Jadwal Realtime</span>
                            </div>
                        </div>
                        <div class="flex items-center gap-3.5 p-3.5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xs">
                            <div class="size-10 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-400/30 shrink-0">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                            </div>
                            <div class="text-left">
                                <span class="text-xs font-heading font-extrabold text-amber-400 block">100% Bebas Bentrok</span>
                                <span class="text-[11px] text-slate-400 font-medium">Validasi Surat Tugas BMN</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Slide 2 Content -->
                <div class="hero-content-slide transition-all duration-700 opacity-0 translate-y-4 pointer-events-none absolute inset-0 w-full max-w-3xl space-y-6 text-left">
                    <div class="text-xs font-heading font-bold tracking-widest text-emerald-400 uppercase flex items-center gap-2">
                        <span class="inline-block size-2 rounded-xs bg-emerald-400"></span>
                        <span>DIGITALISASI MANAJEMEN ARMADA & TRANSPORTASI KAMPUS</span>
                    </div>
                    <h1 class="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white leading-tight tracking-tight">
                        Reservasi Cerdas &<br>Bebas Bentrok
                    </h1>
                    <p class="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-normal">
                        Sistem Radar Operasional Real-time dan Monitoring Penggunaan Bahan Bakar Minyak Terpadu Berbasis Digital Untuk Menjamin Kesiapan Transportasi Kedinasan Di Lingkungan Kampus Caruban Madiun.
                    </p>
                    <div class="flex flex-wrap items-center gap-4 pt-2">
                        <a href="#data-pinjam" class="px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-heading font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02]">
                            <span>PANTAU JADWAL OPERASIONAL</span>
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                        </a>
                        <a href="#alur" class="px-7 py-3.5 rounded-xl border border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-white font-heading font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-all">
                            <span>ALUR SOP PEMINJAMAN</span>
                        </a>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 max-w-xl">
                        <div class="flex items-center gap-3.5 p-3.5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xs">
                            <div class="size-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-400/30 shrink-0">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                            </div>
                            <div class="text-left">
                                <span class="text-xs font-heading font-extrabold text-white block">0 Kendala Kampus</span>
                                <span class="text-[11px] text-slate-400 font-medium">Sinkronisasi Jadwal Realtime</span>
                            </div>
                        </div>
                        <div class="flex items-center gap-3.5 p-3.5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xs">
                            <div class="size-10 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-400/30 shrink-0">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                            </div>
                            <div class="text-left">
                                <span class="text-xs font-heading font-extrabold text-amber-400 block">100% Bebas Bentrok</span>
                                <span class="text-[11px] text-slate-400 font-medium">Validasi Surat Tugas BMN</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Slide 3 Content -->
                <div class="hero-content-slide transition-all duration-700 opacity-0 translate-y-4 pointer-events-none absolute inset-0 w-full max-w-3xl space-y-6 text-left">
                    <div class="text-xs font-heading font-bold tracking-widest text-blue-400 uppercase flex items-center gap-2">
                        <span class="inline-block size-2 rounded-xs bg-blue-400"></span>
                        <span>MODERN SMART TRANSPORTATION TERINTEGRASI SSO & MULTI-PRODI</span>
                    </div>
                    <h1 class="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white leading-tight tracking-tight">
                        Smart Vehicle<br>Management UNS
                    </h1>
                    <p class="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl font-normal">
                        Akses Terpadu Satu Pintu Untuk Seluruh Armada Dinas (Innova Reborn, HiAce Commuter, Avanza Veloz, Elf Long) Guna Mempermudah Mobilitas Kedinasan, Riset Terapan, dan Pengabdian Civitas Kampus Madiun.
                    </p>
                    <div class="flex flex-wrap items-center gap-4 pt-2">
                        <a href="/login" class="px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-heading font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02]">
                            <span>MASUK DASHBOARD</span>
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                        </a>
                        <a href="#alur" class="px-7 py-3.5 rounded-xl border border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-white font-heading font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-all">
                            <span>INFORMASI OPERASIONAL</span>
                        </a>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 max-w-xl">
                        <div class="flex items-center gap-3.5 p-3.5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xs">
                            <div class="size-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-400/30 shrink-0">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                            </div>
                            <div class="text-left">
                                <span class="text-xs font-heading font-extrabold text-white block">0 Kendala Kampus</span>
                                <span class="text-[11px] text-slate-400 font-medium">Sinkronisasi Jadwal Realtime</span>
                            </div>
                        </div>
                        <div class="flex items-center gap-3.5 p-3.5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xs">
                            <div class="size-10 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-400/30 shrink-0">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                            </div>
                            <div class="text-left">
                                <span class="text-xs font-heading font-extrabold text-amber-400 block">100% Bebas Bentrok</span>
                                <span class="text-[11px] text-slate-400 font-medium">Validasi Surat Tugas BMN</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <!-- Bottom Bar Controls (Geser ke Bawah on Left, Carousel Controls on Right) -->
            <div class="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pt-8 border-t border-white/10 mt-6">
                
                <!-- Left: Geser ke Bawah Button -->
                <a href="#alur" class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-700/80 bg-slate-950/80 hover:bg-slate-900 text-xs font-heading font-medium text-slate-300 hover:text-white transition-all shadow-md">
                    <span>Geser ke Bawah</span>
                    <svg class="w-3.5 h-3.5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                </a>

                <!-- Right: Carousel Navigation & Disclaimer -->
                <div class="flex flex-col items-end">
                    <div class="flex items-center gap-3 px-4 py-2 rounded-full border border-slate-700/80 bg-slate-950/90 text-xs font-heading font-bold shadow-xl">
                        <!-- Prev -->
                        <button type="button" id="hero-prev" class="text-slate-400 hover:text-white transition-colors p-1" aria-label="Slide sebelumnya">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7"/></svg>
                        </button>

                        <!-- Indicators -->
                        <div class="flex items-center gap-1.5" id="hero-indicators">
                            <button type="button" class="hero-dot w-6 h-1.5 rounded-full bg-amber-400 transition-all" data-slide="0" aria-label="Slide 1"></button>
                            <button type="button" class="hero-dot size-1.5 rounded-full bg-slate-600 hover:bg-slate-400 transition-all" data-slide="1" aria-label="Slide 2"></button>
                            <button type="button" class="hero-dot size-1.5 rounded-full bg-slate-600 hover:bg-slate-400 transition-all" data-slide="2" aria-label="Slide 3"></button>
                        </div>

                        <!-- Counter -->
                        <span id="hero-counter" class="text-amber-400 font-mono tracking-wider ml-1">01 / 03</span>

                        <!-- Next -->
                        <button type="button" id="hero-next" class="text-slate-400 hover:text-white transition-colors p-1" aria-label="Slide selanjutnya">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/></svg>
                        </button>
                    </div>

                    <!-- Disclaimer text -->
                    <div class="text-[10px] text-slate-400 text-right mt-1.5 flex items-center justify-end gap-1 font-medium">
                        <span class="text-amber-400">ℹ</span>
                        <span>* Gambar hanya pemanis</span>
                    </div>
                </div>

            </div>

        </div>
    </section>



    <!-- 6. SEKSI ALUR SOP PEMINJAMAN 4 LANGKAH -->
    <section id="alur" class="py-20 bg-slate-50 border-b border-slate-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div class="text-center max-w-3xl mx-auto space-y-3 mb-16" data-aos="fade-up">
                <div class="text-xs font-heading font-bold text-blue-600 uppercase tracking-widest">
                    Standar Operasional Prosedur
                </div>
                <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
                    4 Langkah Mudah Peminjaman Mobil Dinas
                </h2>
                <p class="text-slate-500 text-sm sm:text-base">
                    Proses pengajuan hingga pelaksanaan dinas dilakukan secara transparan, terintegrasi, dan terdata resmi.
                </p>
            </div>

            <!-- Steps Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                <div class="p-6 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-3 relative" data-aos="fade-up" data-aos-delay="100">
                    <span class="text-xs font-heading font-extrabold text-blue-600 block uppercase tracking-wider">Langkah 01</span>
                    <h4 class="text-base font-heading font-bold text-slate-900">Pengajuan Mandiri</h4>
                    <p class="text-xs text-slate-600 leading-relaxed">
                        Peminjam (Dosen/Tendik) mengisi tanggal, jam, keperluan dinas, dan mengunggah draft usulan surat tugas.
                    </p>
                </div>

                <div class="p-6 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-3 relative" data-aos="fade-up" data-aos-delay="200">
                    <span class="text-xs font-heading font-extrabold text-amber-600 block uppercase tracking-wider">Langkah 02</span>
                    <h4 class="text-base font-heading font-bold text-slate-900">Verifikasi Berkas</h4>
                    <p class="text-xs text-slate-600 leading-relaxed">
                        Pimpinan / BMN memvalidasi ketersediaan armada, memeriksa usulan, dan menyetujui status permohonan.
                    </p>
                </div>

                <div class="p-6 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-3 relative" data-aos="fade-up" data-aos-delay="300">
                    <span class="text-xs font-heading font-extrabold text-emerald-600 block uppercase tracking-wider">Langkah 03</span>
                    <h4 class="text-base font-heading font-bold text-slate-900">Surat Tugas & Driver</h4>
                    <p class="text-xs text-slate-600 leading-relaxed">
                        Surat Tugas resmi diunggah ke sistem dan pengemudi dinas menerima disposisi jadwal penugasan.
                    </p>
                </div>

                <div class="p-6 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-3 relative" data-aos="fade-up" data-aos-delay="400">
                    <span class="text-xs font-heading font-extrabold text-slate-900 block uppercase tracking-wider">Langkah 04</span>
                    <h4 class="text-base font-heading font-bold text-slate-900">Live Pelaksanaan</h4>
                    <p class="text-xs text-slate-600 leading-relaxed">
                        Pada jam pelaksanaan status berubah menjadi perjalanan dinas aktif dan otomatis selesai pada jam akhir.
                    </p>
                </div>

            </div>

        </div>
    </section>

    <!-- 7. SEKSI MONITORING 10 DATA PEMINJAMAN TERKINI -->
    <section id="data-pinjam" class="py-20 bg-white border-b border-slate-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8" data-aos="fade-up">
                <div class="space-y-2">
                    <div class="text-xs font-heading font-bold text-blue-600 uppercase tracking-widest">
                        Data Operasional Armada
                    </div>
                    <h2 class="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
                        10 Data Peminjaman Mobil Terkini
                    </h2>
                    <p class="text-slate-500 text-sm">
                        Status operasional mobil dinas kampus terupdate secara otomatis berdasarkan waktu server.
                    </p>
                </div>

                <!-- Legend Badges -->
                <div class="flex flex-wrap items-center gap-2 text-xs font-heading font-bold">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-300">
                        <span class="size-2 rounded-full bg-emerald-600"></span>
                        On The Way (Sedang Jalan)
                    </span>
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-100 text-blue-800 border border-blue-300">
                        <span class="size-2 rounded-full bg-blue-600"></span>
                        Booked (Terjadwal)
                    </span>
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-100 text-red-800 border border-red-300">
                        <span class="size-2 rounded-full bg-red-600"></span>
                        Pending (Menunggu)
                    </span>
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-100 text-orange-800 border border-orange-300">
                        <span class="size-2 rounded-full bg-orange-600"></span>
                        Completed (Selesai)
                    </span>
                </div>
            </div>

            <!-- Table Card Container -->
            <div class="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden" data-aos="fade-up" data-aos-delay="100">
                <div class="overflow-x-auto">
                    <table class="w-full text-sm text-left text-slate-700">
                        
                        <thead class="text-xs uppercase font-heading font-extrabold bg-slate-100 text-slate-900 border-b border-slate-200">
                            <tr>
                                <th scope="col" class="w-12 px-5 py-4 text-center">#</th>
                                <th scope="col" class="w-36 px-5 py-4">Tanggal</th>
                                <th scope="col" class="w-32 px-5 py-4">Waktu</th>
                                <th scope="col" class="w-56 px-5 py-4">Peminjam</th>
                                <th scope="col" class="px-5 py-4 min-w-[220px]">Kegiatan / Keperluan</th>
                                <th scope="col" class="w-44 px-5 py-4">Sumber Dana</th>
                                <th scope="col" class="w-36 px-5 py-4 text-center">Status</th>
                            </tr>
                        </thead>

                        <tbody class="divide-y divide-slate-200">
                            @forelse ($pinjam_mobils as $key => $list)
                                <tr class="hover:bg-slate-50/80 transition-colors">
                                    
                                    <td class="px-5 py-4 text-center font-heading font-bold text-slate-500" valign="top">
                                        {{ $key + 1 }}
                                    </td>

                                    <td class="px-5 py-4 font-medium text-slate-900 whitespace-nowrap" valign="top">
                                        <div class="font-heading font-bold text-slate-900">
                                            {{ substr($list['tgl_pinjam'], 8, 2) }}/{{ substr($list['tgl_pinjam'], 5, 2) }}/{{ substr($list['tgl_pinjam'], 0, 4) }}
                                        </div>
                                    </td>

                                    <td class="px-5 py-4 text-slate-700 whitespace-nowrap" valign="top">
                                        <span class="px-2 py-1 rounded bg-slate-100 border border-slate-200 text-xs font-mono font-semibold">
                                            {{ substr($list['jam_mulai'], 0, 5) }} - {{ substr($list['jam_selesai'], 0, 5) }}
                                        </span>
                                    </td>

                                    <td class="px-5 py-4 font-heading font-bold text-slate-900" valign="top">
                                        <div class="text-sm text-slate-900">
                                            {{ $list['user']['name'] ?? 'Civitas UNS' }}
                                        </div>
                                        <div class="text-[11px] font-normal text-slate-500 mt-0.5">
                                            Role: {{ ucfirst($list['user']['role'] ?? 'Dosen/Tendik') }}
                                        </div>
                                    </td>

                                    <td class="px-5 py-4 text-slate-700" valign="top">
                                        <div class="whitespace-pre-wrap font-medium text-slate-800 line-clamp-3">
                                            {{ $list['kegiatan'] }}
                                        </div>
                                    </td>

                                    <td class="px-5 py-4 text-xs font-heading font-semibold text-slate-700" valign="top">
                                        @if(($list['sumber_dana_kegiatan'] ?? '') == 'dana_sireva')
                                            <span class="inline-flex items-center px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">Dana Sireva</span>
                                        @elseif(($list['sumber_dana_kegiatan'] ?? '') == 'dana_hibah')
                                            <span class="inline-flex items-center px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">Dana Hibah</span>
                                        @elseif(($list['sumber_dana_kegiatan'] ?? '') == 'dana_program_studi')
                                            <span class="inline-flex items-center px-2 py-0.5 rounded bg-purple-50 text-purple-800 border border-purple-200">Dana Prodi</span>
                                        @else
                                            <span class="inline-flex items-center px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">Operasional</span>
                                        @endif
                                    </td>

                                    <td class="px-5 py-4 text-center whitespace-nowrap" valign="top">
                                        @if ($list['status_booking'] == 'on_the_way')
                                            <div class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-bold bg-emerald-600 text-white shadow-xs">
                                                <span class="size-1.5 rounded-full bg-white"></span>
                                                On The Way
                                            </div>
                                        @elseif ($list['status_booking'] == 'booked')
                                            <div class="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-heading font-bold bg-blue-100 text-blue-800 border border-blue-300">
                                                Booked
                                            </div>
                                        @elseif ($list['status_booking'] == 'pending')
                                            <div class="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-heading font-bold bg-red-100 text-red-800 border border-red-300">
                                                Pending
                                            </div>
                                        @elseif ($list['status_booking'] == 'complete')
                                            <div class="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-heading font-bold bg-orange-100 text-orange-800 border border-orange-300">
                                                Completed
                                            </div>
                                        @elseif ($list['status_booking'] == 'rejected')
                                            <div class="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-heading font-bold bg-slate-200 text-slate-800 border border-slate-300">
                                                Ditolak
                                            </div>
                                        @else
                                            <div class="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-heading font-bold bg-slate-100 text-slate-700">
                                                {{ ucfirst($list['status']) }}
                                            </div>
                                        @endif
                                    </td>

                                </tr>
                            @empty
                                <tr>
                                    <td colspan="7" class="px-6 py-12 text-center text-slate-500">
                                        <div class="flex flex-col items-center justify-center gap-2">
                                            <span class="font-heading font-bold text-slate-700">Belum Ada Data Peminjaman Aktif</span>
                                            <span class="text-xs text-slate-400">Seluruh armada saat ini siap diajukan peminjaman.</span>
                                        </div>
                                    </td>
                                </tr>
                            @endforelse
                        </tbody>

                    </table>
                </div>

                <div class="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 font-medium">
                    <div>Menampilkan 10 riwayat operasional kendaraan terbaru di UNS Kampus Madiun.</div>
                    <a href="/dashboard/pinjam_mobils" class="font-heading font-bold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1">
                        <span>Kelola & Rekapitulasi Lengkap di Dashboard</span>
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                    </a>
                </div>
            </div>

        </div>
    </section>

    <!-- 8. STATISTIK COUNTER BAR -->
    <section class="py-14 text-white border-b border-slate-800" style="background-color: #081738; color: #ffffff;">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                
                <div class="space-y-1" data-aos="fade-up" data-aos-delay="100">
                    <div class="text-4xl sm:text-5xl font-black font-heading text-white">8</div>
                    <div class="text-xs sm:text-sm font-heading font-bold text-slate-200">Kendaraan Operasional</div>
                    <div class="text-[11px] text-slate-400">Armada Kampus Madiun</div>
                </div>

                <div class="space-y-1" data-aos="fade-up" data-aos-delay="200">
                    <div class="text-4xl sm:text-5xl font-black font-heading text-amber-400">3</div>
                    <div class="text-xs sm:text-sm font-heading font-bold text-slate-200">Sumber Alokasi Dana</div>
                    <div class="text-[11px] text-slate-400">Sireva &bull; Hibah &bull; Prodi</div>
                </div>

                <div class="space-y-1" data-aos="fade-up" data-aos-delay="300">
                    <div class="text-4xl sm:text-5xl font-black font-heading text-emerald-400">100%</div>
                    <div class="text-xs sm:text-sm font-heading font-bold text-slate-200">Bebas Jadwal Bentrok</div>
                    <div class="text-[11px] text-slate-400">Validasi Digital Real-time</div>
                </div>

                <div class="space-y-1" data-aos="fade-up" data-aos-delay="400">
                    <div class="text-4xl sm:text-5xl font-black font-heading text-blue-400">0</div>
                    <div class="text-xs sm:text-sm font-heading font-bold text-slate-200">Berkas Fisik (Zero Paper)</div>
                    <div class="text-[11px] text-slate-400">100% Digital Terpadu</div>
                </div>

            </div>
        </div>
    </section>

    <!-- SEKSI FAQ -->
    <section id="faq" class="py-20 bg-slate-50 border-b border-slate-200">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div class="text-center space-y-3 mb-12" data-aos="fade-up">
                <div class="text-xs font-heading font-bold text-blue-600 uppercase tracking-widest">
                    Pusat Informasi & SOP
                </div>
                <h2 class="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
                    Pertanyaan yang Sering Diajukan (FAQ)
                </h2>
            </div>

            <div class="space-y-4" data-aos="fade-up" data-aos-delay="100">
                
                <details class="group bg-white p-5 rounded-xl border border-slate-200 shadow-2xs open:border-blue-400">
                    <summary class="flex justify-between items-center font-heading font-bold text-slate-900 cursor-pointer list-none text-sm sm:text-base">
                        <span>Siapa saja yang berhak mengajukan peminjaman mobil dinas?</span>
                        <span class="transition group-open:rotate-180 text-blue-600 font-bold">▾</span>
                    </summary>
                    <p class="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed border-t border-slate-100 pt-3">
                        Seluruh Dosen dan Tenaga Kependidikan (Tendik) di lingkungan Universitas Sebelas Maret Kampus Caruban Madiun yang memiliki agenda kedinasan, riset terapan, pengabdian masyarakat, atau operasional akademik resmi.
                    </p>
                </details>

                <details class="group bg-white p-5 rounded-xl border border-slate-200 shadow-2xs open:border-blue-400">
                    <summary class="flex justify-between items-center font-heading font-bold text-slate-900 cursor-pointer list-none text-sm sm:text-base">
                        <span>Bagaimana mekanisme pengunggahan Usulan Surat Tugas?</span>
                        <span class="transition group-open:rotate-180 text-blue-600 font-bold">▾</span>
                    </summary>
                    <p class="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed border-t border-slate-100 pt-3">
                        Peminjam wajib mengunggah berkas draft usulan permohonan dalam format PDF atau DOCX pada formulir pengajuan di dashboard. Verifikator BMN akan memeriksa berkas tersebut sebelum menerbitkan status persetujuan.
                    </p>
                </details>

                <details class="group bg-white p-5 rounded-xl border border-slate-200 shadow-2xs open:border-blue-400">
                    <summary class="flex justify-between items-center font-heading font-bold text-slate-900 cursor-pointer list-none text-sm sm:text-base">
                        <span>Bagaimana mekanisme penugasan pengemudi dan bahan bakar?</span>
                        <span class="transition group-open:rotate-180 text-blue-600 font-bold">▾</span>
                    </summary>
                    <p class="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed border-t border-slate-100 pt-3">
                        Setelah usulan disetujui, BMN akan mendisposisikan pengemudi resmi kampus beserta alokasi BBM berdasarkan sumber dana yang dipilih (Dana Sireva, Dana Hibah, atau Dana Program Studi).
                    </p>
                </details>

            </div>

        </div>
    </section>

    <!-- 10. EXECUTIVE FOOTER -->
    <footer id="kontak" class="text-white pt-16 pb-12 border-t border-slate-800" style="background-color: #060D1A; color: #ffffff;">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
                
                <!-- Col 1: Brand & Official Identity -->
                <div class="space-y-4 lg:col-span-2">
                    <div class="flex items-center gap-3">
                        <img src="/images/logo/uns_logo.png" alt="Logo UNS" class="h-9 w-9 object-contain brightness-0 invert" onerror="this.onerror=null; this.src='/logo.png';" />
                        <span class="text-sm font-heading font-extrabold tracking-wider text-white">UNIVERSITAS SEBELAS MARET</span>
                    </div>
                    <p class="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
                        Sistem Informasi Pengelolaan & Reservasi Kendaraan Dinas Operasional Universitas Sebelas Maret (UNS) Kampus Caruban / Madiun.
                    </p>
                    <div class="text-xs text-slate-400 space-y-1.5 pt-1">
                        <div class="flex items-center gap-2">
                            <span>📍</span>
                            <span>Jl. Imam Bonjol No.88, Caruban, Kec. Mejayan, Kabupaten Madiun, Jawa Timur 63153</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <span>🌐</span>
                            <span>unsmadiun.id | Portal Master Data & Super App</span>
                        </div>
                    </div>
                </div>

                <!-- Col 2: Navigasi Utama -->
                <div class="space-y-3">
                    <h5 class="text-xs font-heading font-extrabold uppercase tracking-wider text-amber-400">Navigasi Utama</h5>
                    <ul class="space-y-2 text-xs text-slate-300 font-medium">
                        <li><a href="#beranda" class="hover:text-white transition-colors">Beranda</a></li>
                        <li><a href="#alur" class="hover:text-white transition-colors">Fitur Layanan</a></li>
                        <li><a href="#data-pinjam" class="hover:text-white transition-colors">Armada Radar</a></li>
                        <li><a href="#alur" class="hover:text-white transition-colors">SOP Alur</a></li>
                        <li><a href="#kontak" class="hover:text-white transition-colors">Kontak</a></li>
                    </ul>
                </div>

                <!-- Col 3: Layanan Terkait -->
                <div class="space-y-3">
                    <h5 class="text-xs font-heading font-extrabold uppercase tracking-wider text-amber-400">Layanan Terkait</h5>
                    <ul class="space-y-2 text-xs text-slate-300 font-medium">
                        <li><a href="https://unsmadiun.id" target="_blank" class="hover:text-white transition-colors">Portal Super App UNS</a></li>
                        <li><a href="https://ruangku.unsmadiun.id" target="_blank" class="hover:text-white transition-colors">Ruangku UNS Madiun</a></li>
                        <li><a href="/login" class="hover:text-white transition-colors">Masuk Dashboard</a></li>
                        <li><a href="/dashboard" class="hover:text-white transition-colors">Dashboard Utama</a></li>
                        <li><a href="/dashboard/pinjam_mobils" class="hover:text-white transition-colors">Permohonan BMN</a></li>
                    </ul>
                </div>

            </div>

            <!-- Bottom Copyright & Credit -->
            <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                <div>
                    &copy; 2026 Universitas Sebelas Maret (UNS) Kampus Madiun. All rights reserved.
                </div>
                <div class="font-heading font-bold text-slate-400">
                    Mobilku UNS &bull; Smart Vehicle Management Architecture
                </div>
            </div>
        </div>
    </footer>

    <!-- Scripts -->
    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
    <script src="https://unpkg.com/aos@next/dist/aos.js"></script>
    <script type="text/javascript">
        // Init Animate On Scroll
        AOS.init({
            once: true,
            duration: 600,
            offset: 40
        });

        // Mobile Menu Toggle
        const menuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        if (menuBtn && mobileMenu) {
            menuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
        }

        // Real-time Indonesian Live Clock for Top Utility Bar
        function updateLiveTopClock() {
            const now = new Date();
            const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
            const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
            
            const dayName = days[now.getDay()];
            const dateNum = now.getDate();
            const monthName = months[now.getMonth()];
            const yearNum = now.getFullYear();
            
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            
            const clockEl = document.getElementById('live-top-clock');
            if (clockEl) {
                clockEl.innerHTML = `<span class="text-amber-400 font-semibold">${dayName}, ${dateNum} ${monthName} ${yearNum}</span> <span class="text-amber-400">&bull;</span> <span class="text-white font-mono font-medium">${hours}.${minutes}.${seconds} WIB</span>`;
            }
        }
        setInterval(updateLiveTopClock, 1000);
        updateLiveTopClock();

        // 3-Slide Hero Carousel Controller
        (function() {
            let currentSlide = 0;
            const totalSlides = 3;
            let slideInterval;
            
            const bgSlides = document.querySelectorAll('.hero-bg-slide');
            const contentSlides = document.querySelectorAll('.hero-content-slide');
            const dots = document.querySelectorAll('.hero-dot');
            const counter = document.getElementById('hero-counter');
            const prevBtn = document.getElementById('hero-prev');
            const nextBtn = document.getElementById('hero-next');

            function goToSlide(index) {
                currentSlide = (index + totalSlides) % totalSlides;
                
                // Update Backgrounds
                bgSlides.forEach((bg, i) => {
                    if (i === currentSlide) {
                        bg.classList.remove('opacity-0', 'scale-100');
                        bg.classList.add('opacity-100', 'scale-105');
                    } else {
                        bg.classList.remove('opacity-100', 'scale-105');
                        bg.classList.add('opacity-0', 'scale-100');
                    }
                });

                // Update Contents
                contentSlides.forEach((content, i) => {
                    if (i === currentSlide) {
                        content.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none', 'absolute');
                        content.classList.add('opacity-100', 'translate-y-0', 'relative');
                    } else {
                        content.classList.remove('opacity-100', 'translate-y-0', 'relative');
                        content.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none', 'absolute');
                    }
                });

                // Update Dots/Bars
                dots.forEach((dot, i) => {
                    if (i === currentSlide) {
                        dot.className = 'hero-dot w-6 h-1.5 rounded-full bg-amber-400 transition-all';
                    } else {
                        dot.className = 'hero-dot size-1.5 rounded-full bg-slate-600 hover:bg-slate-400 transition-all';
                    }
                });

                // Update Counter
                if (counter) {
                    counter.textContent = `0${currentSlide + 1} / 03`;
                }
            }

            function nextSlide() {
                goToSlide(currentSlide + 1);
            }

            function prevSlide() {
                goToSlide(currentSlide - 1);
            }

            function startAutoPlay() {
                stopAutoPlay();
                slideInterval = setInterval(nextSlide, 6000);
            }

            function stopAutoPlay() {
                if (slideInterval) clearInterval(slideInterval);
            }

            if (prevBtn) {
                prevBtn.addEventListener('click', () => {
                    prevSlide();
                    startAutoPlay();
                });
            }
            if (nextBtn) {
                nextBtn.addEventListener('click', () => {
                    nextSlide();
                    startAutoPlay();
                });
            }

            dots.forEach((dot) => {
                dot.addEventListener('click', () => {
                    const slideIdx = parseInt(dot.getAttribute('data-slide') || '0', 10);
                    goToSlide(slideIdx);
                    startAutoPlay();
                });
            });

            const heroSection = document.getElementById('beranda');
            if (heroSection) {
                heroSection.addEventListener('mouseenter', stopAutoPlay);
                heroSection.addEventListener('mouseleave', startAutoPlay);
            }

            startAutoPlay();
        })();
    </script>
</body>
</html>
