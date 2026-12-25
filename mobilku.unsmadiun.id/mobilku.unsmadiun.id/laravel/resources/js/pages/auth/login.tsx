import { Head, useForm, usePage } from '@inertiajs/react';
import { Key, LoaderCircle, User as UserIcon, Lock, CheckCircle2, Car, ArrowLeft, ShieldCheck } from 'lucide-react';
import { FormEventHandler } from 'react';
import InputError from '@/components/input-error';

type LoginForm = {
    username: string;
    password: string;
    remember: boolean;
};

interface LoginProps {
    status?: string;
    canResetPassword?: boolean;
}

export default function Login({ status }: LoginProps) {
    const { data, setData, post, processing, errors, reset } = useForm<LoginForm>({
        username: '',
        password: '',
        remember: false,
    });

    const { url } = usePage();
    const query = new URLSearchParams(url.split('?')[1] || '');

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/login_userpass', {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Login Administrator & Dosen — Mobilku UNS" />
            
            <div className="min-h-screen w-full bg-slate-100 flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
                {/* Main Card Container */}
                <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
                    
                    {/* LEFT COLUMN: LOGIN FORM (58% on desktop) */}
                    <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-white">
                        <div>
                            {/* Brand Header: Dual Logo (UNS + Mobilku AI Badge) */}
                            <div className="flex items-center gap-3 mb-8">
                                <img
                                    src="/images/logo/uns_logo.png"
                                    alt="Logo UNS"
                                    className="h-11 w-11 object-contain"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = '/logo.png';
                                    }}
                                />
                                <div className="h-9 w-px bg-slate-200"></div>
                                <img
                                    src="/images/logo/mobilku_logo.png"
                                    alt="Logo Mobilku"
                                    className="h-10 w-10 rounded-xl object-contain shadow-2xs border border-slate-100"
                                />
                                <div className="flex flex-col pl-0.5">
                                    <span className="text-sm font-extrabold text-slate-900 tracking-tight leading-tight uppercase font-heading">
                                        MOBILKU
                                    </span>
                                    <span className="text-[11px] text-blue-600 font-bold tracking-wide">
                                        UNS KAMPUS MADIUN
                                    </span>
                                </div>
                            </div>

                            {/* Section Header */}
                            <div className="space-y-2 mb-7">
                                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-heading">
                                    Login Administrator & Dosen
                                </h1>
                                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md">
                                    Masukkan kredensial akun Anda untuk mengakses sistem pemantauan armada dinas, operasional BBM, dan izin peminjaman mobil.
                                </p>
                            </div>

                            {/* Login Form */}
                            <form onSubmit={submit} className="space-y-4">
                                {/* Username Field */}
                                <div className="space-y-1.5">
                                    <label htmlFor="username" className="block text-xs font-bold text-slate-700">
                                        Nama pengguna
                                    </label>
                                    <div className="relative rounded-xl border border-slate-200 bg-slate-50/70 focus-within:bg-white focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <UserIcon className="h-4 w-4" />
                                        </div>
                                        <input
                                            id="username"
                                            type="text"
                                            required
                                            autoFocus
                                            autoComplete="username"
                                            value={data.username}
                                            onChange={(e) => setData('username', e.target.value)}
                                            placeholder="Masukkan nama pengguna"
                                            className="w-full pl-10 pr-4 py-3 bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none rounded-xl"
                                        />
                                    </div>
                                    <InputError message={errors.username} />
                                </div>

                                {/* Password Field */}
                                <div className="space-y-1.5">
                                    <label htmlFor="password" className="block text-xs font-bold text-slate-700">
                                        Kata sandi
                                    </label>
                                    <div className="relative rounded-xl border border-slate-200 bg-slate-50/70 focus-within:bg-white focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <Lock className="h-4 w-4" />
                                        </div>
                                        <input
                                            id="password"
                                            type="password"
                                            required
                                            autoComplete="current-password"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            placeholder="Masukkan kata sandi"
                                            className="w-full pl-10 pr-4 py-3 bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none rounded-xl"
                                        />
                                    </div>
                                    <InputError message={errors.password} />
                                </div>

                                {/* Remember Me */}
                                <div className="flex items-center gap-2 pt-1">
                                    <input
                                        id="remember"
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                                    />
                                    <label htmlFor="remember" className="text-xs text-slate-600 font-medium cursor-pointer select-none">
                                        Ingat saya di perangkat ini
                                    </label>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full py-3.5 px-6 rounded-xl bg-[#1746c6] hover:bg-[#1236a1] active:scale-[0.99] text-white text-xs sm:text-sm font-heading font-extrabold uppercase tracking-wider shadow-md shadow-blue-900/10 transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer disabled:opacity-70"
                                >
                                    {processing ? (
                                        <LoaderCircle className="h-4 w-4 animate-spin text-white" />
                                    ) : null}
                                    <span>LOGIN DASHBOARD</span>
                                </button>
                            </form>

                            {/* SSO Divider */}
                            <div className="relative my-6 text-center">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-slate-200"></div>
                                </div>
                                <span className="relative bg-white px-3 text-[10px] font-bold tracking-widest text-slate-400 uppercase font-heading">
                                    ATAU JALUR SSO
                                </span>
                            </div>

                            {/* SSO Action Button */}
                            <div>
                                <a
                                    href="/sso"
                                    className="w-full py-3 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-heading font-bold shadow-2xs transition-all flex items-center justify-center gap-2.5 text-center"
                                >
                                    <Key className="h-4 w-4 text-blue-600" />
                                    <span>Masuk dengan Super App SSO UNS</span>
                                </a>
                                {query.get('status') === 'sso_error' && (
                                    <div className="mt-2 text-center text-xs text-red-600 font-medium">
                                        Akun SSO belum terdaftar di sistem. Silakan hubungi admin.
                                    </div>
                                )}
                                {status && (
                                    <div className="mt-2 text-center text-xs text-green-600 font-medium">
                                        {status}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Back to Home Link */}
                        <div className="pt-8 text-center">
                            <a
                                href="/"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
                            >
                                <ArrowLeft className="h-3.5 w-3.5" />
                                <span>Kembali ke Halaman Utama</span>
                            </a>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: BRANDED INFO PANEL (42% on desktop) */}
                    <div className="lg:col-span-5 bg-gradient-to-br from-[#081738] via-[#0b1a3d] to-[#122e6b] text-white p-6 sm:p-10 lg:p-12 flex flex-col justify-between relative overflow-hidden border-t lg:border-t-0 lg:border-l border-slate-800">
                        {/* Background mesh texture */}
                        <div className="absolute inset-0 bg-[radial-gradient(#ffffff10_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

                        <div className="relative z-10 space-y-6">
                            {/* Top Mockup Card / Visual Banner */}
                            <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xl border border-white/20 text-slate-900 text-center space-y-3">
                                <div className="flex items-center justify-center gap-2.5">
                                    <img
                                        src="/images/logo/uns_logo.png"
                                        alt="Logo UNS"
                                        className="h-8 w-8 object-contain"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = '/logo.png';
                                        }}
                                    />
                                    <div className="h-6 w-px bg-slate-200"></div>
                                    <img
                                        src="/images/logo/mobilku_logo.png"
                                        alt="Logo Mobilku"
                                        className="h-8 w-8 object-contain"
                                    />
                                    <div className="text-left">
                                        <span className="text-xs font-black font-heading text-slate-900 block leading-tight">
                                            MOBILKU
                                        </span>
                                        <span className="text-[9px] text-blue-600 font-bold block">
                                            UNS KAMPUS MADIUN
                                        </span>
                                    </div>
                                </div>
                                <div className="rounded-xl overflow-hidden border border-slate-200/80 shadow-inner bg-slate-950 aspect-video relative">
                                    <img
                                        src="/images/banner/uns_caruban_gate_original.png"
                                        alt="Gerbang Kampus UNS Madiun"
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = '/images/banner/hero_car_fleet.jpg';
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-2.5">
                                        <span className="text-[10px] font-bold text-white tracking-wide">
                                            🚗 Operasional Kampus Madiun
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-center gap-2 text-[10px] font-semibold text-slate-600">
                                    <span className="inline-flex items-center gap-1">
                                        <span className="size-1.5 rounded-full bg-emerald-500"></span>
                                        Real-time Monitoring
                                    </span>
                                    <span>&bull;</span>
                                    <span className="inline-flex items-center gap-1">
                                        <span className="size-1.5 rounded-full bg-blue-500"></span>
                                        Fleet Management
                                    </span>
                                </div>
                            </div>

                            {/* Gold Badge */}
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-400/15 border border-amber-400/30 text-amber-400 text-[11px] font-heading font-extrabold tracking-wider uppercase">
                                <Car className="h-3.5 w-3.5" />
                                <span>ARMADA DINAS KAMPUS CARUBAN</span>
                            </div>

                            {/* Panel Heading & Subtitle */}
                            <div className="space-y-2">
                                <h2 className="text-xl sm:text-2xl font-black font-heading text-white tracking-tight leading-snug">
                                    Pusat Kendaraan & Armada Pintar
                                </h2>
                                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                                    Sistem terintegrasi pemantauan jadwal perjalanan dinas, okupansi armada, dan permohonan izin operasional resmi.
                                </p>
                            </div>

                            {/* Feature Highlights */}
                            <div className="space-y-3 pt-1">
                                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs flex items-start gap-3">
                                    <div className="size-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 border border-blue-400/30">
                                        <CheckCircle2 className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <span className="text-xs font-bold font-heading text-white block">
                                            Pemantauan Waktu Nyata
                                        </span>
                                        <span className="text-[11px] text-slate-300 leading-tight block mt-0.5">
                                            Matriks status okupansi seluruh armada mobil dinas secara live.
                                        </span>
                                    </div>
                                </div>

                                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xs flex items-start gap-3">
                                    <div className="size-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-400/30">
                                        <ShieldCheck className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <span className="text-xs font-bold font-heading text-amber-400 block">
                                            Peminjaman Mobil & Driver
                                        </span>
                                        <span className="text-[11px] text-slate-300 leading-tight block mt-0.5">
                                            Alur verifikasi BMN, disposisi driver, dan validasi surat tugas.
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Panel Footer */}
                        <div className="relative z-10 pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                            <div>&copy; 2026 UNS Madiun</div>
                            <div className="font-semibold text-slate-300">Pusat Armada & Jadwal Pintar</div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}
