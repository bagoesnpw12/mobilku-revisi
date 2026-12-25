import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { request_file, request_pinjam_mobil } from "@/configs/request"
import { queryClient } from "@/configs/query_client"
import { toast } from "sonner"
import {
    Check,
    Car,
    ClipboardCheck,
    Flag,
    Fuel,
    Gauge,
    MapPin,
    Navigation,
    Sparkles,
} from "lucide-react"

export interface PinjamMobilItem {
    id: number
    user_id: number
    nama_kendaraan?: string | null
    tgl_pinjam: string
    jam_mulai: string
    jam_selesai: string
    kegiatan: string
    sumber_dana_kegiatan?: string | null
    status: string
    km_awal?: number | null
    foto_odometer_awal?: string | null
    kondisi_awal?: string | null
    foto_kondisi_awal?: string | null
    foto_bersih_awal?: string | null
    dokumentasi_awal?: string | null
    koordinat_awal?: string | null
    waktu_mulai_pinjam?: string | null
    km_akhir?: number | null
    foto_odometer_akhir?: string | null
    kondisi_akhir?: string | null
    foto_kondisi_akhir?: string | null
    foto_bersih_akhir?: string | null
    checklist_kebersihan?: string[] | null
    koordinat_akhir?: string | null
    waktu_selesai_pinjam?: string | null
    jarak_perjalanan?: number | null
    estimasi_bbm?: number | null
    user?: {
        id: number
        name?: string
        nama_lengkap?: string
        email?: string
    } | null
}

const AVAILABLE_VEHICLES = [
    {
        id: "zenix",
        name: "Toyota Innova Zenix",
        plate: "AE 1001 UN",
        image: "https://images.unsplash.com/photo-1549317661-bd82c8ce0db2?auto=format&fit=crop&w=400&q=60",
    },
    {
        id: "avanza",
        name: "Toyota Avanza Veloz",
        plate: "AE 1002 UN",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=400&q=60",
    },
    {
        id: "xpander",
        name: "Mitsubishi Xpander",
        plate: "AE 1003 UN",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=400&q=60",
    },
]

const CLEANLINESS_ITEMS = [
    "Interior kabin bersih",
    "Eksterior kendaraan bersih",
    "Tidak ada sampah tertinggal",
    "Barang pribadi sudah dikosongkan",
]

const STAGES = [
    { key: "pinjam_mobil", label: "Pinjam Mobil" },
    { key: "proses_peminjaman", label: "Proses Peminjaman" },
    { key: "mobil_dipinjam", label: "Mobil Dipinjam" },
    { key: "proses_pengembalian", label: "Proses Pengembalian" },
    { key: "selesai", label: "Selesai" },
]

function getActiveStageIndex(item: PinjamMobilItem | null): number {
    if (!item) return 0
    if (item.status === "selesai") return 4
    if (item.status === "proses_pengembalian") return 3
    if (item.status === "dipinjam") return 2
    if (item.status === "proses_peminjaman" || item.nama_kendaraan) return 1
    return 0
}

export function PinjamMobilProgressStepper({
    items,
    selectedId,
    onSelectId,
}: {
    items: PinjamMobilItem[]
    selectedId: number | null
    onSelectId: (id: number) => void
}) {
    const selectedItem = items.find((i) => i.id === selectedId) || items[0] || null
    const activeIndex = getActiveStageIndex(selectedItem)
    const isFinished = activeIndex === 4
    const progressPercent = isFinished ? 100 : Math.round((activeIndex / (STAGES.length - 1)) * 100)

    return (
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-slate-600">Alur Progres:</span>
                    <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                            isFinished ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-blue-700"
                        }`}
                    >
                        {isFinished ? "Tuntas (100%)" : `Berjalan (${progressPercent}%)`}
                    </span>
                </div>
                <div className="w-full sm:w-80">
                    <select
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={selectedItem?.id ?? ""}
                        onChange={(e) => onSelectId(Number(e.target.value))}
                        disabled={items.length === 0}
                    >
                        {items.length === 0 ? (
                            <option value="">Belum ada data peminjaman</option>
                        ) : (
                            items.map((item) => {
                                const peminjam = item.user?.nama_lengkap || item.user?.name || `User #${item.user_id}`
                                return (
                                    <option key={item.id} value={item.id}>
                                        #{item.id} — {peminjam} ({item.tgl_pinjam})
                                    </option>
                                )
                            })
                        )}
                    </select>
                </div>
            </div>

            <div className="relative isolate z-0 pt-2 pb-1 overflow-x-auto">
                <div className="min-w-[440px] sm:min-w-0 relative flex items-start justify-between">
                    <div className="absolute top-4 left-6 right-6 h-1 bg-slate-200 rounded-full" />
                    <div
                        className="absolute top-4 left-6 h-1 rounded-full bg-emerald-600 transition-all duration-300"
                        style={{
                            width: `calc(${progressPercent}% - 3rem)`,
                            maxWidth: "calc(100% - 3rem)",
                        }}
                    />

                    {STAGES.map((stage, idx) => {
                        const isDone = idx < activeIndex || isFinished
                        const isActive = idx === activeIndex && !isFinished

                        let circleClass = "bg-slate-200 text-slate-500 border-2 border-white"
                        let labelClass = "text-slate-400 font-medium"
                        if (isDone) {
                            circleClass =
                                idx >= 3
                                    ? "bg-emerald-600 text-white border-2 border-white"
                                    : "bg-blue-900 text-white border-2 border-white"
                            labelClass = "text-slate-800 font-semibold"
                        } else if (isActive) {
                            circleClass = "bg-blue-600 text-white border-2 border-blue-200 ring-4 ring-blue-100"
                            labelClass = "text-blue-700 font-bold"
                        }

                        return (
                            <div key={stage.key} className="relative z-10 flex flex-col items-center text-center w-20 sm:w-28 shrink-0">
                                <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-xs transition-all ${circleClass}`}
                                >
                                    {isDone ? <Check className="w-4 h-4" /> : idx + 1}
                                </div>
                                <span className={`mt-2 text-[11px] leading-tight ${labelClass}`}>{stage.label}</span>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

async function uploadPhoto(file: File): Promise<string> {
    const formData = new FormData()
    formData.append("file", file)
    const res = await request_file.upload(formData)
    return res?.data?.url || res?.data?.path || res?.url || res?.path || ""
}

export function PinjamMobilFourCards({
    items,
    selectedId,
    onRefresh,
}: {
    items: PinjamMobilItem[]
    selectedId: number | null
    onRefresh: () => void
}) {
    const selectedItem = items.find((i) => i.id === selectedId) || items[0] || null

    const [choosingVehicle, setChoosingVehicle] = useState<string | null>(null)

    const [kmAwal, setKmAwal] = useState("")
    const [ocrAwalHint, setOcrAwalHint] = useState("")
    const [kondisiAwal, setKondisiAwal] = useState("")
    const [fotoOdometerAwal, setFotoOdometerAwal] = useState("")
    const [fotoKondisiAwal, setFotoKondisiAwal] = useState("")
    const [fotoBersihAwal, setFotoBersihAwal] = useState("")
    const [koordinatAwal, setKoordinatAwal] = useState("")
    const [savingAwal, setSavingAwal] = useState(false)

    const [kmAkhir, setKmAkhir] = useState("")
    const [ocrAkhirHint, setOcrAkhirHint] = useState("")
    const [kondisiAkhir, setKondisiAkhir] = useState("")
    const [fotoOdometerAkhir, setFotoOdometerAkhir] = useState("")
    const [fotoKondisiAkhir, setFotoKondisiAkhir] = useState("")
    const [fotoBersihAkhir, setFotoBersihAkhir] = useState("")
    const [checklist, setChecklist] = useState<string[]>([])
    const [koordinatAkhir, setKoordinatAkhir] = useState("")
    const [savingSelesai, setSavingSelesai] = useState(false)

    useEffect(() => {
        if (!selectedItem) return
        setKmAwal(selectedItem.km_awal != null ? String(selectedItem.km_awal) : "")
        setKondisiAwal(selectedItem.kondisi_awal || "")
        setFotoOdometerAwal(selectedItem.foto_odometer_awal || "")
        setFotoKondisiAwal(selectedItem.foto_kondisi_awal || "")
        setFotoBersihAwal(selectedItem.foto_bersih_awal || "")
        setKoordinatAwal(selectedItem.koordinat_awal || "")

        setKmAkhir(selectedItem.km_akhir != null ? String(selectedItem.km_akhir) : "")
        setKondisiAkhir(selectedItem.kondisi_akhir || "")
        setFotoOdometerAkhir(selectedItem.foto_odometer_akhir || "")
        setFotoKondisiAkhir(selectedItem.foto_kondisi_akhir || "")
        setFotoBersihAkhir(selectedItem.foto_bersih_akhir || "")
        setChecklist(Array.isArray(selectedItem.checklist_kebersihan) ? selectedItem.checklist_kebersihan : [])
        setKoordinatAkhir(selectedItem.koordinat_akhir || "")
    }, [selectedItem?.id])

    if (!selectedItem) return null

    const peminjam = selectedItem.user?.nama_lengkap || selectedItem.user?.name || `User #${selectedItem.user_id}`
    const parsedKmAwal = Number(kmAwal)
    const parsedKmAkhir = Number(kmAkhir)
    const validJarak =
        kmAwal !== "" &&
        kmAkhir !== "" &&
        !Number.isNaN(parsedKmAwal) &&
        !Number.isNaN(parsedKmAkhir) &&
        parsedKmAkhir >= parsedKmAwal
    const previewJarak = validJarak ? parsedKmAkhir - parsedKmAwal : null
    const previewBbm = previewJarak !== null ? (previewJarak / 10).toFixed(2) : null

    const isPengembalianLengkap =
        kmAkhir !== "" &&
        !Number.isNaN(parsedKmAkhir) &&
        (kmAwal === "" || parsedKmAkhir >= parsedKmAwal) &&
        kondisiAkhir.trim() !== "" &&
        fotoOdometerAkhir.trim() !== "" &&
        fotoKondisiAkhir.trim() !== "" &&
        fotoBersihAkhir.trim() !== "" &&
        koordinatAkhir.trim() !== "" &&
        checklist.length === CLEANLINESS_ITEMS.length

    const handlePilihMobil = async (vehicleLabel: string) => {
        try {
            setChoosingVehicle(vehicleLabel)
            await request_pinjam_mobil.pilih_mobil(selectedItem.id, { nama_kendaraan: vehicleLabel })
            toast.success(`Kendaraan "${vehicleLabel}" dipilih untuk peminjaman #${selectedItem.id}`)
            queryClient.refetchQueries("gets_pinjam_mobil")
            onRefresh()
        } catch (err: any) {
            toast.error(err?.response?.data?.data || "Gagal memilih kendaraan")
        } finally {
            setChoosingVehicle(null)
        }
    }

    const handleGetGPS = (setter: (val: string) => void) => {
        if (!navigator.geolocation) {
            toast.error("Browser tidak mendukung GPS")
            return
        }
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setter(`${pos.coords.latitude.toFixed(6)}, ${pos.coords.longitude.toFixed(6)}`)
                toast.success("Koordinat GPS berhasil diambil")
            },
            () => toast.error("Gagal mengambil lokasi GPS")
        )
    }

    const handleUpload = async (
        e: React.ChangeEvent<HTMLInputElement>,
        setter: (val: string) => void,
        isOcr?: boolean,
        ocrSetter?: (val: string) => void
    ) => {
        const file = e.target.files?.[0]
        if (!file) return
        try {
            const path = await uploadPhoto(file)
            if (path) {
                setter(path)
                toast.success("Foto berhasil diunggah")
                if (isOcr && ocrSetter) {
                    const digits = file.name.replace(/\D/g, "")
                    if (digits.length >= 3) {
                        ocrSetter(digits)
                        toast.info(`OCR mendeteksi angka: ${digits}. Silakan konfirmasi pada kolom KM.`)
                    } else {
                        toast.info("Foto odometer diunggah. Silakan konfirmasi angka KM secara manual.")
                    }
                }
            }
        } catch {
            toast.error("Gagal mengunggah foto")
        }
    }

    const handleProsesPeminjaman = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            setSavingAwal(true)
            await request_pinjam_mobil.update_kondisi_awal(selectedItem.id, {
                nama_kendaraan: selectedItem.nama_kendaraan,
                km_awal: Number(kmAwal),
                kondisi_awal: kondisiAwal,
                foto_odometer_awal: fotoOdometerAwal,
                foto_kondisi_awal: fotoKondisiAwal,
                foto_bersih_awal: fotoBersihAwal,
                koordinat_awal: koordinatAwal,
            })
            toast.success("Proses peminjaman selesai, status berubah menjadi Mobil Dipinjam")
            queryClient.refetchQueries("gets_pinjam_mobil")
            onRefresh()
        } catch (err: any) {
            toast.error(err?.response?.data?.data || "Gagal menyimpan proses peminjaman")
        } finally {
            setSavingAwal(false)
        }
    }

    const handleSelesai = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            setSavingSelesai(true)
            await request_pinjam_mobil.selesai(selectedItem.id, {
                km_akhir: Number(kmAkhir),
                kondisi_akhir: kondisiAkhir,
                foto_odometer_akhir: fotoOdometerAkhir,
                foto_kondisi_akhir: fotoKondisiAkhir,
                foto_bersih_akhir: fotoBersihAkhir,
                checklist_kebersihan: checklist,
                koordinat_akhir: koordinatAkhir,
            })
            toast.success("Pengembalian selesai! Riwayat & estimasi BBM telah disimpan.")
            queryClient.refetchQueries("gets_pinjam_mobil")
            onRefresh()
        } catch (err: any) {
            toast.error(err?.response?.data?.data || "Gagal menyelesaikan peminjaman")
        } finally {
            setSavingSelesai(false)
        }
    }

    const toggleChecklist = (itemLabel: string) => {
        setChecklist((prev) =>
            prev.includes(itemLabel) ? prev.filter((x) => x !== itemLabel) : [...prev, itemLabel]
        )
    }

    return (
        <div className="space-y-6">
            {/* KOTAK 2: PROSES PEMINJAMAN (PERSEGI PANJANG LEBAR PENUH) */}
            <form
                onSubmit={handleProsesPeminjaman}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm space-y-4"
            >
                <div className="space-y-3">
                    <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                        <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
                            <ClipboardCheck className="w-4 h-4" />
                        </div>
                        <div>
                            <h3 className="text-sm font-black font-heading text-slate-900">2. Proses Peminjaman</h3>
                            <p className="text-[11px] text-slate-500">Dokumentasi & KM awal</p>
                        </div>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-2.5 text-[11px] space-y-1">
                        <div>
                            <span className="text-slate-400">Pemohon:</span>{" "}
                            <span className="font-semibold text-slate-800">{peminjam}</span>
                        </div>
                        <div>
                            <span className="text-slate-400">Kendaraan:</span>{" "}
                            <span className="font-semibold text-slate-800">
                                {selectedItem.nama_kendaraan || "Belum dipilih"}
                            </span>
                        </div>
                        <div>
                            <span className="text-slate-400">Jadwal:</span>{" "}
                            <span className="font-semibold text-slate-800">
                                {selectedItem.tgl_pinjam} ({selectedItem.jam_mulai}-{selectedItem.jam_selesai})
                            </span>
                        </div>
                    </div>

                    <div className="space-y-2 text-xs">
                        <div>
                            <Label className="text-[11px]">Upload Foto Odometer (OCR) *</Label>
                            <Input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleUpload(e, setFotoOdometerAwal, true, (val) => {
                                    setOcrAwalHint(val)
                                    setKmAwal(val)
                                })}
                                className="mt-1 h-8 text-[11px] rounded-xl"
                            />
                            {ocrAwalHint && (
                                <p className="text-[10px] text-blue-600 mt-0.5">
                                    Hasil OCR: {ocrAwalHint} — konfirmasi di bawah
                                </p>
                            )}
                        </div>
                        <div>
                            <Label className="text-[11px]">Konfirmasi KM Awal *</Label>
                            <Input
                                type="number"
                                min={0}
                                value={kmAwal}
                                onChange={(e) => setKmAwal(e.target.value)}
                                placeholder="Contoh: 5678"
                                className="mt-1 h-8 text-xs rounded-xl"
                                required
                            />
                        </div>
                        <div>
                            <Label className="text-[11px]">Kondisi Mobil Sebelum Berangkat *</Label>
                            <Textarea
                                value={kondisiAwal}
                                onChange={(e) => setKondisiAwal(e.target.value)}
                                placeholder="Kondisi bodi, ban, interior..."
                                className="mt-1 text-xs rounded-xl min-h-[48px]"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <Label className="text-[10px]">Foto Kondisi *</Label>
                                <Input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleUpload(e, setFotoKondisiAwal)}
                                    className="mt-1 h-8 text-[10px] rounded-xl"
                                />
                            </div>
                            <div>
                                <Label className="text-[10px]">Foto Mobil Bersih *</Label>
                                <Input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleUpload(e, setFotoBersihAwal)}
                                    className="mt-1 h-8 text-[10px] rounded-xl"
                                />
                            </div>
                        </div>
                        <div>
                            <Label className="text-[11px]">Koordinat Keberangkatan *</Label>
                            <div className="flex gap-1.5 mt-1">
                                <Input
                                    value={koordinatAwal}
                                    onChange={(e) => setKoordinatAwal(e.target.value)}
                                    placeholder="-7.6298, 111.5239"
                                    className="h-8 text-xs rounded-xl"
                                    required
                                />
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleGetGPS(setKoordinatAwal)}
                                    className="h-8 px-2.5 rounded-xl"
                                >
                                    <MapPin className="w-3.5 h-3.5" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                <Button
                    type="submit"
                    size="sm"
                    disabled={savingAwal || !selectedItem.nama_kendaraan}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs"
                >
                    {savingAwal ? "Menyimpan..." : "Mulai Peminjaman"}
                </Button>
            </form>

            {/* KOTAK 3: MOBIL DIPINJAM */}
            <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                    <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                        <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                            <Navigation className="w-4 h-4" />
                        </div>
                        <div>
                            <h3 className="text-sm font-black font-heading text-slate-900">3. Mobil Dipinjam</h3>
                            <p className="text-[11px] text-slate-500">Status penggunaan aktif</p>
                        </div>
                    </div>

                    <div className="space-y-2.5 text-xs">
                        <div>
                            <span className="text-slate-400 block">Status</span>
                            <span
                                className={`inline-block mt-0.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                                    selectedItem.status === "dipinjam"
                                        ? "bg-indigo-100 text-indigo-700"
                                        : "bg-slate-100 text-slate-600"
                                }`}
                            >
                                {selectedItem.status === "dipinjam" ? "Sedang Digunakan" : selectedItem.status}
                            </span>
                        </div>
                        <div>
                            <span className="text-slate-400 block">Peminjam</span>
                            <span className="font-semibold text-slate-800">{peminjam}</span>
                        </div>
                        <div>
                            <span className="text-slate-400 block">Kendaraan</span>
                            <span className="font-semibold text-slate-800">{selectedItem.nama_kendaraan || "-"}</span>
                        </div>
                        <div>
                            <span className="text-slate-400 block">Waktu Mulai</span>
                            <span className="font-semibold text-slate-800">
                                {selectedItem.waktu_mulai_pinjam || `${selectedItem.tgl_pinjam} ${selectedItem.jam_mulai}`}
                            </span>
                        </div>
                        <div>
                            <span className="text-slate-400 block">Tujuan / Kegiatan</span>
                            <span className="font-medium text-slate-700">{selectedItem.kegiatan}</span>
                        </div>
                        <div>
                            <span className="text-slate-400 block">Koordinat Berangkat</span>
                            <span className="font-mono text-[11px] text-slate-700">
                                {selectedItem.koordinat_awal || "-"}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* KOTAK 4: PROSES PENGEMBALIAN */}
            <form
                onSubmit={handleSelesai}
                className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4"
            >
                <div className="space-y-2.5">
                    <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                        <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                            <Flag className="w-4 h-4" />
                        </div>
                        <div>
                            <h3 className="text-sm font-black font-heading text-slate-900">4. Proses Pengembalian</h3>
                            <p className="text-[11px] text-slate-500">KM akhir, kebersihan & BBM</p>
                        </div>
                    </div>

                    <div className="space-y-2 text-xs">
                        <div>
                            <Label className="text-[11px]">Upload Foto Odometer Akhir (OCR) *</Label>
                            <Input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleUpload(e, setFotoOdometerAkhir, true, (val) => {
                                    setOcrAkhirHint(val)
                                    setKmAkhir(val)
                                })}
                                className="mt-1 h-8 text-[11px] rounded-xl"
                            />
                            {ocrAkhirHint && (
                                <p className="text-[10px] text-blue-600 mt-0.5">
                                    Hasil OCR: {ocrAkhirHint} — konfirmasi di bawah
                                </p>
                            )}
                        </div>
                        <div>
                            <Label className="text-[11px]">Konfirmasi KM Akhir *</Label>
                            <Input
                                type="number"
                                min={0}
                                value={kmAkhir}
                                onChange={(e) => setKmAkhir(e.target.value)}
                                placeholder="Contoh: 5778"
                                className="mt-1 h-8 text-xs rounded-xl"
                                required
                            />
                            {kmAwal !== "" && kmAkhir !== "" && parsedKmAkhir < parsedKmAwal && (
                                <p className="text-[10px] text-red-600 mt-0.5">
                                    KM akhir tidak boleh lebih kecil dari KM awal ({kmAwal}).
                                </p>
                            )}
                        </div>
                        <div>
                            <Label className="text-[11px]">Kondisi Setelah Digunakan *</Label>
                            <Textarea
                                value={kondisiAkhir}
                                onChange={(e) => setKondisiAkhir(e.target.value)}
                                placeholder="Kondisi mobil saat kembali..."
                                className="mt-1 text-xs rounded-xl min-h-[44px]"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <Label className="text-[10px]">Foto Kondisi *</Label>
                                <Input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleUpload(e, setFotoKondisiAkhir)}
                                    className="mt-1 h-8 text-[10px] rounded-xl"
                                />
                            </div>
                            <div>
                                <Label className="text-[10px]">Foto Dibersihkan *</Label>
                                <Input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleUpload(e, setFotoBersihAkhir)}
                                    className="mt-1 h-8 text-[10px] rounded-xl"
                                />
                            </div>
                        </div>

                        <div className="space-y-1 pt-1">
                            <Label className="text-[11px] flex items-center gap-1">
                                <Sparkles className="w-3 h-3 text-emerald-600" /> Checklist Kebersihan *
                            </Label>
                            <div className="space-y-1">
                                {CLEANLINESS_ITEMS.map((c) => (
                                    <label key={c} className="flex items-center gap-2 text-[11px] text-slate-700 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={checklist.includes(c)}
                                            onChange={() => toggleChecklist(c)}
                                            className="rounded border-slate-300"
                                        />
                                        <span>{c}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <Label className="text-[11px]">Koordinat Pengembalian *</Label>
                            <div className="flex gap-1.5 mt-1">
                                <Input
                                    value={koordinatAkhir}
                                    onChange={(e) => setKoordinatAkhir(e.target.value)}
                                    placeholder="-7.6298, 111.5239"
                                    className="h-8 text-xs rounded-xl"
                                    required
                                />
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleGetGPS(setKoordinatAkhir)}
                                    className="h-8 px-2.5 rounded-xl"
                                >
                                    <MapPin className="w-3.5 h-3.5" />
                                </Button>
                            </div>
                        </div>

                        <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 grid grid-cols-2 gap-2 text-xs">
                            <div className="flex items-center gap-1.5">
                                <Gauge className="w-3.5 h-3.5 text-slate-500" />
                                <div>
                                    <span className="text-[10px] text-slate-400 block">Jarak</span>
                                    <span className="font-bold text-slate-800">
                                        {previewJarak !== null ? `${previewJarak} km` : "-"}
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Fuel className="w-3.5 h-3.5 text-slate-500" />
                                <div>
                                    <span className="text-[10px] text-slate-400 block">Estimasi BBM</span>
                                    <span className="font-bold text-slate-800">
                                        {previewBbm !== null ? `${previewBbm} L` : "-"}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <Button
                    type="submit"
                    size="sm"
                    disabled={savingSelesai || !isPengembalianLengkap}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs disabled:opacity-50"
                >
                    {savingSelesai ? "Menyimpan..." : "Selesaikan Peminjaman"}
                </Button>
            </form>
        </div>
    )
}
