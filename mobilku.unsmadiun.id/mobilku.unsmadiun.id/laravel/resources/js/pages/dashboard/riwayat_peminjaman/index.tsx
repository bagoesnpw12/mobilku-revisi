import { useMemo, useState } from "react"
import { Head, usePage } from "@inertiajs/react"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Input } from "@/components/ui/input"
import { Car, CheckCircle2, ClipboardCheck, FileText, Fuel, Gauge, Info, Search } from "lucide-react"
import { PinjamMobilItem } from "@/components/pinjam-mobil-workflow"

export default function RiwayatPeminjamanPage() {
    const { riwayat = [] } = usePage<{ riwayat: PinjamMobilItem[] }>().props

    const [filterKendaraan, setFilterKendaraan] = useState("")
    const [filterPeminjam, setFilterPeminjam] = useState("")
    const [filterTanggal, setFilterTanggal] = useState("")

    const filteredData = useMemo(() => {
        return riwayat.filter((item) => {
            const kendaraan = (item.nama_kendaraan || "").toLowerCase()
            const peminjam = (item.user?.nama_lengkap || item.user?.name || "").toLowerCase()
            const tanggal = item.tgl_pinjam || ""

            const matchKendaraan = !filterKendaraan || kendaraan.includes(filterKendaraan.toLowerCase())
            const matchPeminjam = !filterPeminjam || peminjam.includes(filterPeminjam.toLowerCase())
            const matchTanggal = !filterTanggal || tanggal === filterTanggal

            return matchKendaraan && matchPeminjam && matchTanggal
        })
    }, [riwayat, filterKendaraan, filterPeminjam, filterTanggal])

    const summary = useMemo(() => {
        const totalPermohonan = riwayat.length
        const totalPemeriksaan = riwayat.filter((r) => r.km_awal !== null && r.km_awal !== undefined).length
        const totalSelesai = riwayat.filter((r) => r.status === "selesai").length
        const totalKm = riwayat.reduce((acc, r) => acc + (Number(r.jarak_perjalanan) || 0), 0)
        const totalBbm = riwayat.reduce((acc, r) => acc + (Number(r.estimasi_bbm) || 0), 0)

        return {
            totalPermohonan,
            totalPemeriksaan,
            totalSelesai,
            totalKm,
            totalBbm: Number(totalBbm.toFixed(2)),
        }
    }, [riwayat])

    return (
        <SidebarProvider>
            <Head title="Riwayat Peminjaman" />
            <AppSidebar />
            <SidebarInset className="bg-slate-50/70 min-w-0 overflow-x-hidden">
                <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-white/90 backdrop-blur px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <SidebarTrigger className="-ml-1" />
                        <div>
                            <h1 className="text-base sm:text-lg font-black font-heading text-slate-900">
                                Riwayat Peminjaman Mobil Dinas
                            </h1>
                            <p className="text-[11px] text-slate-500 hidden sm:block">
                                Rekapitulasi perjalanan, kilometer kendaraan, dan estimasi konsumsi BBM
                            </p>
                        </div>
                    </div>
                </header>

                <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
                    {/* 5 KARTU RINGKASAN */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                                <FileText className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[11px] text-slate-500 font-medium">Total Permohonan</p>
                                <p className="text-xl font-black text-slate-900">{summary.totalPermohonan}</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600">
                                <ClipboardCheck className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[11px] text-slate-500 font-medium">Pemeriksaan Kondisi</p>
                                <p className="text-xl font-black text-slate-900">{summary.totalPemeriksaan}</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
                                <CheckCircle2 className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[11px] text-slate-500 font-medium">Peminjaman Selesai</p>
                                <p className="text-xl font-black text-slate-900">{summary.totalSelesai}</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
                                <Gauge className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[11px] text-slate-500 font-medium">Total Kilometer</p>
                                <p className="text-xl font-black text-slate-900">
                                    {summary.totalKm.toLocaleString("id-ID")} <span className="text-xs font-semibold">km</span>
                                </p>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600">
                                <Fuel className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[11px] text-slate-500 font-medium">Total Estimasi BBM</p>
                                <p className="text-xl font-black text-slate-900">
                                    {summary.totalBbm.toLocaleString("id-ID")} <span className="text-xs font-semibold">L</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* KETERANGAN ESTIMASI BBM */}
                    <div className="rounded-2xl bg-blue-50/80 border border-blue-200 px-4 py-3 flex items-start gap-2.5 text-xs text-blue-800">
                        <Info className="w-4 h-4 shrink-0 mt-0.5 text-blue-600" />
                        <p>
                            <strong>Catatan:</strong> Angka BBM dihitung otomatis menggunakan rumus{" "}
                            <code className="font-mono bg-blue-100 px-1 rounded">Jarak / 10</code> (asumsi konsumsi 1 liter untuk 10 km).
                            Nilai ini merupakan <strong>estimasi</strong>, bukan jumlah BBM aktual yang diisi.
                        </p>
                    </div>

                    {/* FILTER & TABEL RIWAYAT */}
                    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="relative">
                                <Car className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                <Input
                                    value={filterKendaraan}
                                    onChange={(e) => setFilterKendaraan(e.target.value)}
                                    placeholder="Filter kendaraan..."
                                    className="pl-9 h-9 text-xs rounded-xl"
                                />
                            </div>
                            <div className="relative">
                                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                <Input
                                    value={filterPeminjam}
                                    onChange={(e) => setFilterPeminjam(e.target.value)}
                                    placeholder="Filter peminjam..."
                                    className="pl-9 h-9 text-xs rounded-xl"
                                />
                            </div>
                            <div>
                                <Input
                                    type="date"
                                    value={filterTanggal}
                                    onChange={(e) => setFilterTanggal(e.target.value)}
                                    className="h-9 text-xs rounded-xl"
                                />
                            </div>
                        </div>

                        <div className="overflow-x-auto rounded-2xl border border-slate-200">
                            <table className="w-full text-left border-collapse text-xs">
                                <thead>
                                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px]">
                                        <th className="px-4 py-3 font-bold">ID</th>
                                        <th className="px-4 py-3 font-bold">Peminjam</th>
                                        <th className="px-4 py-3 font-bold">Kendaraan</th>
                                        <th className="px-4 py-3 font-bold">Tanggal &amp; Jam</th>
                                        <th className="px-4 py-3 font-bold">Kegiatan</th>
                                        <th className="px-4 py-3 font-bold">Status</th>
                                        <th className="px-4 py-3 font-bold text-right">KM Awal</th>
                                        <th className="px-4 py-3 font-bold text-right">KM Akhir</th>
                                        <th className="px-4 py-3 font-bold text-right">Jarak</th>
                                        <th className="px-4 py-3 font-bold text-right">Estimasi BBM</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredData.length === 0 ? (
                                        <tr>
                                            <td colSpan={10} className="px-4 py-8 text-center text-slate-400">
                                                Tidak ada data riwayat peminjaman yang sesuai.
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredData.map((item) => {
                                            const peminjam = item.user?.nama_lengkap || item.user?.name || `User #${item.user_id}`
                                            return (
                                                <tr key={item.id} className="hover:bg-slate-50/70">
                                                    <td className="px-4 py-3 font-semibold text-slate-700">#{item.id}</td>
                                                    <td className="px-4 py-3 font-medium text-slate-900">{peminjam}</td>
                                                    <td className="px-4 py-3 text-slate-700">{item.nama_kendaraan || "-"}</td>
                                                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                                                        <div>{item.tgl_pinjam}</div>
                                                        <div className="text-[11px] text-slate-400">
                                                            {item.jam_mulai} - {item.jam_selesai}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 text-slate-700 max-w-[200px] truncate">
                                                        {item.kegiatan}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                                                            {item.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 text-right font-mono text-slate-700">
                                                        {item.km_awal !== null && item.km_awal !== undefined
                                                            ? item.km_awal.toLocaleString("id-ID")
                                                            : "-"}
                                                    </td>
                                                    <td className="px-4 py-3 text-right font-mono text-slate-700">
                                                        {item.km_akhir !== null && item.km_akhir !== undefined
                                                            ? item.km_akhir.toLocaleString("id-ID")
                                                            : "-"}
                                                    </td>
                                                    <td className="px-4 py-3 text-right font-semibold text-slate-900">
                                                        {item.jarak_perjalanan !== null && item.jarak_perjalanan !== undefined
                                                            ? `${item.jarak_perjalanan.toLocaleString("id-ID")} km`
                                                            : "-"}
                                                    </td>
                                                    <td className="px-4 py-3 text-right font-semibold text-emerald-700">
                                                        {item.estimasi_bbm !== null && item.estimasi_bbm !== undefined
                                                            ? `${item.estimasi_bbm} L`
                                                            : "-"}
                                                    </td>
                                                </tr>
                                            )
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </SidebarInset>
        </SidebarProvider>
    )
}
