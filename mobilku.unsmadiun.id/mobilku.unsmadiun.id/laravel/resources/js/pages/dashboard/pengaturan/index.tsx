import { AppSidebar } from "@/components/app-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import UploadFile from "@/components/widget.upload-file"
import { request_file, request_pengaturan } from "@/configs/request"
import { Head, router } from "@inertiajs/react"
import { useMutation } from "@tanstack/react-query"
import axios from "axios"
import { Formik } from "formik"
import { CheckCircle2, MessageSquare, Send, ShieldCheck, Smartphone } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"
import * as yup from "yup"

const DEFAULT_TEMPLATES = {
    submit: `*[Mobilku UNS] PERMOHONAN PEMINJAMAN BARU*\n\nID: #{id}\nPeminjam: {nama_peminjam}\nKegiatan: {kegiatan}\nJadwal: {tgl_pinjam} ({jam_mulai} - {jam_selesai} WIB)\nStatus: Menunggu Verifikasi Admin\n\nPantau status di: {link_sistem}`,
    approve: `*[Mobilku UNS] PEMINJAMAN DISETUJUI / AKTIF*\n\nYth. {nama_peminjam},\nPermohonan mobil dinas #{id} Anda telah DISETUJUI.\nKendaraan: {nama_kendaraan}\nKegiatan: {kegiatan}\nJadwal: {tgl_pinjam} ({jam_mulai} - {jam_selesai} WIB)\nKM Awal: {km_awal}\n\nMohon jaga kondisi & kebersihan armada. Detail: {link_sistem}`,
    reject: `*[Mobilku UNS] PEMINJAMAN DITOLAK*\n\nYth. {nama_peminjam},\nPermohonan mobil dinas #{id} untuk kegiatan "{kegiatan}" ({tgl_pinjam}) belum dapat disetujui.\nSilakan hubungi admin atau ajukan ulang pada jadwal lain.\nPortal: {link_sistem}`,
    finish: `*[Mobilku UNS] PEMINJAMAN SELESAI*\n\nYth. {nama_peminjam},\nTerima kasih, pengembalian mobil dinas #{id} telah selesai dicatat.\nKendaraan: {nama_kendaraan}\nKM: {km_awal} -> {km_akhir} ({jarak} km)\nEstimasi BBM: {estimasi_bbm} liter\nKoordinat Kembali: {koordinat_akhir}\nPortal: {link_sistem}`,
}

export default function Page() {
    const [pengaturan, setPengaturan] = useState<Record<string, string>>({})

    useEffect(() => {
        act_mt_pengaturans()
    }, [])

    const act_mt_pengaturans = () => {
        mt_pengaturans.mutate(undefined, {
            onSuccess: (data: any) => {
                setPengaturan(data?.data || {})
            },
        })
    }

    const mt_pengaturans = useMutation({
        mutationFn: () => request_pengaturan.get({}),
        onError: () => {
            toast.error("Gagal memuat pengaturan!", { position: "bottom-center" })
        },
    })

    return (
        <SidebarProvider>
            <Head title="Pengaturan Sistem — Mobilku UNS Madiun" />
            <AppSidebar variant="inset" />
            <SidebarInset className="bg-slate-100/70 min-h-screen min-w-0 overflow-x-hidden">
                <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-white/90 backdrop-blur px-4 sm:px-6">
                    <div className="flex items-center gap-2 min-w-0">
                        <SidebarTrigger className="-ml-1 shrink-0" />
                        <Separator orientation="vertical" className="mr-1 h-5" />
                        <div className="min-w-0">
                            <h1 className="font-heading text-sm sm:text-base font-extrabold text-slate-900 truncate">
                                Pengaturan Sistem
                            </h1>
                            <p className="text-[11px] text-slate-500 truncate hidden sm:block">
                                Identitas portal & WhatsApp Gateway (Wablas Personal Only)
                            </p>
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-4 sm:p-6 max-w-5xl w-full mx-auto space-y-6">
                    <Tabs defaultValue="whatsapp" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 max-w-md mb-4">
                            <TabsTrigger value="whatsapp" className="gap-1.5 text-xs sm:text-sm">
                                <MessageSquare className="size-4" />
                                WhatsApp (Personal)
                            </TabsTrigger>
                            <TabsTrigger value="portal" className="gap-1.5 text-xs sm:text-sm">
                                <ShieldCheck className="size-4" />
                                Portal & Landing
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="whatsapp">
                            <PengaturanWhatsApp data={pengaturan} act_mt_pengaturans={act_mt_pengaturans} />
                        </TabsContent>

                        <TabsContent value="portal">
                            <PengaturanHomepage data={pengaturan} act_mt_pengaturans={act_mt_pengaturans} />
                        </TabsContent>
                    </Tabs>
                </main>
            </SidebarInset>
        </SidebarProvider>
    )
}

const PengaturanWhatsApp = (props: { data: Record<string, string>; act_mt_pengaturans: () => void }) => {
    const [testPhone, setTestPhone] = useState("")
    const [sendingTest, setSendingTest] = useState(false)
    const [testResult, setTestResult] = useState<string | null>(null)

    const update_pengaturan = useMutation({
        mutationFn: (params: any) => request_pengaturan.update(params),
        onSuccess: () => {
            props.act_mt_pengaturans()
            toast.success("Pengaturan WhatsApp berhasil disimpan!")
        },
        onError: () => {
            toast.error("Gagal menyimpan pengaturan WhatsApp!", { position: "bottom-center" })
        },
    })

    const handleSendTest = async (fallbackPhones: string) => {
        setSendingTest(true)
        setTestResult(null)
        try {
            const res = await axios.post("/api/pengaturans/test-wa", {
                phone: testPhone.trim() || fallbackPhones.trim(),
            })
            if (res.data?.sent) {
                toast.success(`Tes WA terkirim ke ${res.data.total_targets} nomor!`)
                setTestResult(`Berhasil terkirim ke ${res.data.total_targets} nomor personal (tanpa grup).`)
            } else {
                toast.error(res.data?.reason || "Gagal mengirim tes WA.")
                setTestResult(res.data?.reason || "Gagal mengirim.")
            }
        } catch (err: any) {
            const msg = err?.response?.data?.reason || err?.message || "Gagal mengirim tes WA."
            toast.error(msg)
            setTestResult(msg)
        } finally {
            setSendingTest(false)
        }
    }

    const rawTestMode = props.data?.wa_test_mode ?? "true"
    const isTestModeInit = ["1", "true", "yes", "on"].includes(String(rawTestMode).toLowerCase())

    return (
        <Formik
            enableReinitialize
            initialValues={{
                wa_base_url: props.data?.wa_base_url || "https://smg.wablas.com",
                wa_token: props.data?.wa_token || "",
                wa_secret_key: props.data?.wa_secret_key || "",
                wa_device_id: props.data?.wa_device_id || "",
                wa_sender: props.data?.wa_sender || "",
                wa_admin_numbers: props.data?.wa_admin_numbers || "",
                wa_test_mode: isTestModeInit,
                wa_test_numbers: props.data?.wa_test_numbers || "",
                wa_tpl_submit: props.data?.wa_tpl_submit || DEFAULT_TEMPLATES.submit,
                wa_tpl_approve: props.data?.wa_tpl_approve || DEFAULT_TEMPLATES.approve,
                wa_tpl_reject: props.data?.wa_tpl_reject || DEFAULT_TEMPLATES.reject,
                wa_tpl_finish: props.data?.wa_tpl_finish || DEFAULT_TEMPLATES.finish,
            }}
            onSubmit={async (values, actions) => {
                const payload = [
                    { type: "wa_base_url", content: values.wa_base_url },
                    { type: "wa_admin_numbers", content: values.wa_admin_numbers },
                    { type: "wa_test_mode", content: values.wa_test_mode ? "true" : "false" },
                    { type: "wa_test_numbers", content: values.wa_test_numbers },
                    { type: "wa_device_id", content: values.wa_device_id },
                    { type: "wa_sender", content: values.wa_sender },
                    { type: "wa_tpl_submit", content: values.wa_tpl_submit },
                    { type: "wa_tpl_approve", content: values.wa_tpl_approve },
                    { type: "wa_tpl_reject", content: values.wa_tpl_reject },
                    { type: "wa_tpl_finish", content: values.wa_tpl_finish },
                ]
                if (values.wa_token.trim()) {
                    payload.push({ type: "wa_token", content: values.wa_token.trim() })
                }
                if (values.wa_secret_key.trim()) {
                    payload.push({ type: "wa_secret_key", content: values.wa_secret_key.trim() })
                }
                await update_pengaturan.mutateAsync({ data: payload })
                actions.setSubmitting(false)
            }}
        >
            {(formik) => (
                <form onSubmit={formik.handleSubmit} className="space-y-6">
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs space-y-5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                            <div>
                                <div className="flex items-center gap-2">
                                    <Smartphone className="size-5 text-emerald-600" />
                                    <h2 className="font-heading text-base font-extrabold text-slate-900">
                                        WhatsApp Gateway (Wablas — Personal Only)
                                    </h2>
                                </div>
                                <p className="text-xs text-slate-500 mt-1">
                                    Hanya mengirim pesan ke nomor WhatsApp personal (tidak menggunakan WA Group). Kosongkan token/secret jika ingin tetap memakai nilai aman dari file <code className="text-slate-700">.env</code> server.
                                </p>
                            </div>
                            <span className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-bold text-emerald-700">
                                <CheckCircle2 className="size-3.5" />
                                Personal Only
                            </span>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-amber-50/70 border border-amber-200 p-3.5">
                            <div>
                                <p className="text-xs font-bold text-amber-900">
                                    Mode Testing Developer
                                </p>
                                <p className="text-[11px] text-amber-800">
                                    Jika <strong>aktif</strong>, semua notifikasi otomatis dialihkan ke nomor testing. Jika <strong>nonaktif (Live)</strong>, notifikasi otomatis sinkron ke kolom <code className="font-mono">no_wa</code> akun peminjam & admin.
                                </p>
                            </div>
                            <Switch
                                checked={formik.values.wa_test_mode}
                                onCheckedChange={(checked) => formik.setFieldValue("wa_test_mode", checked)}
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label className="text-xs font-bold">Domain / Base URL Wablas</Label>
                                <Input
                                    name="wa_base_url"
                                    value={formik.values.wa_base_url}
                                    onChange={formik.handleChange}
                                    placeholder="https://smg.wablas.com"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label className="text-xs font-bold">Device ID / Sender</Label>
                                <div className="grid grid-cols-2 gap-2">
                                    <Input
                                        name="wa_device_id"
                                        value={formik.values.wa_device_id}
                                        onChange={formik.handleChange}
                                        placeholder="MLNHYR"
                                    />
                                    <Input
                                        name="wa_sender"
                                        value={formik.values.wa_sender}
                                        onChange={formik.handleChange}
                                        placeholder="62897..."
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label className="text-xs font-bold">API Token Wablas (opsional override .env)</Label>
                                <Input
                                    type="password"
                                    name="wa_token"
                                    value={formik.values.wa_token}
                                    onChange={formik.handleChange}
                                    placeholder="Kosongkan untuk pakai .env server"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label className="text-xs font-bold">API Secret Key Wablas (opsional override .env)</Label>
                                <Input
                                    type="password"
                                    name="wa_secret_key"
                                    value={formik.values.wa_secret_key}
                                    onChange={formik.handleChange}
                                    placeholder="Kosongkan untuk pakai .env server"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label className="text-xs font-bold">Nomor Testing Developer (pisahkan koma)</Label>
                                <Input
                                    name="wa_test_numbers"
                                    value={formik.values.wa_test_numbers}
                                    onChange={formik.handleChange}
                                    placeholder="085231287023, 6281459066263"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label className="text-xs font-bold">Nomor Admin / Verifikator (mode Live)</Label>
                                <Input
                                    name="wa_admin_numbers"
                                    value={formik.values.wa_admin_numbers}
                                    onChange={formik.handleChange}
                                    placeholder="085231287023, 6281459066263"
                                />
                            </div>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                            <p className="text-xs font-bold text-slate-800">Kirim Tes Pesan WhatsApp (Personal)</p>
                            <div className="flex flex-col sm:flex-row gap-2">
                                <Input
                                    value={testPhone}
                                    onChange={(e) => setTestPhone(e.target.value)}
                                    placeholder="Contoh: 085231287023, 6281459066263 (kosong = pakai default)"
                                    className="bg-white"
                                />
                                <Button
                                    type="button"
                                    variant="outline"
                                    disabled={sendingTest}
                                    onClick={() => handleSendTest(formik.values.wa_test_numbers)}
                                    className="gap-1.5 shrink-0"
                                >
                                    <Send className="size-4" />
                                    {sendingTest ? "Mengirim..." : "Kirim Tes WA"}
                                </Button>
                            </div>
                            {testResult && <p className="text-xs text-slate-600">{testResult}</p>}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs space-y-5">
                        <div>
                            <h3 className="font-heading text-sm sm:text-base font-extrabold text-slate-900">
                                Template Pesan WhatsApp Personal (4 Tahap)
                            </h3>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Variabel tersedia: <code className="text-[11px] bg-slate-100 px-1 rounded">{"{id}"}</code>{" "}
                                <code className="text-[11px] bg-slate-100 px-1 rounded">{"{nama_peminjam}"}</code>{" "}
                                <code className="text-[11px] bg-slate-100 px-1 rounded">{"{nama_kendaraan}"}</code>{" "}
                                <code className="text-[11px] bg-slate-100 px-1 rounded">{"{kegiatan}"}</code>{" "}
                                <code className="text-[11px] bg-slate-100 px-1 rounded">{"{tgl_pinjam}"}</code>{" "}
                                <code className="text-[11px] bg-slate-100 px-1 rounded">{"{jam_mulai}"}</code>{" "}
                                <code className="text-[11px] bg-slate-100 px-1 rounded">{"{jam_selesai}"}</code>{" "}
                                <code className="text-[11px] bg-slate-100 px-1 rounded">{"{km_awal}"}</code>{" "}
                                <code className="text-[11px] bg-slate-100 px-1 rounded">{"{km_akhir}"}</code>{" "}
                                <code className="text-[11px] bg-slate-100 px-1 rounded">{"{jarak}"}</code>{" "}
                                <code className="text-[11px] bg-slate-100 px-1 rounded">{"{estimasi_bbm}"}</code>{" "}
                                <code className="text-[11px] bg-slate-100 px-1 rounded">{"{link_sistem}"}</code>
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label className="text-xs font-bold">1. Permohonan Baru (Ke Admin)</Label>
                                <Textarea
                                    rows={6}
                                    name="wa_tpl_submit"
                                    value={formik.values.wa_tpl_submit}
                                    onChange={formik.handleChange}
                                    className="text-xs font-mono"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label className="text-xs font-bold">2. Disetujui / Aktif (Ke Peminjam)</Label>
                                <Textarea
                                    rows={6}
                                    name="wa_tpl_approve"
                                    value={formik.values.wa_tpl_approve}
                                    onChange={formik.handleChange}
                                    className="text-xs font-mono"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label className="text-xs font-bold">3. Ditolak (Ke Peminjam)</Label>
                                <Textarea
                                    rows={5}
                                    name="wa_tpl_reject"
                                    value={formik.values.wa_tpl_reject}
                                    onChange={formik.handleChange}
                                    className="text-xs font-mono"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label className="text-xs font-bold">4. Pengembalian Selesai (Ke Peminjam & Admin)</Label>
                                <Textarea
                                    rows={5}
                                    name="wa_tpl_finish"
                                    value={formik.values.wa_tpl_finish}
                                    onChange={formik.handleChange}
                                    className="text-xs font-mono"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Button type="submit" disabled={formik.isSubmitting || update_pengaturan.isPending}>
                                {update_pengaturan.isPending ? "Menyimpan..." : "Simpan Pengaturan WhatsApp"}
                            </Button>
                        </div>
                    </div>
                </form>
            )}
        </Formik>
    )
}

const PengaturanHomepage = (props: { data: Record<string, string>; act_mt_pengaturans: () => void }) => {
    const update_pengaturan = useMutation({
        mutationFn: (params: any) => request_pengaturan.update(params),
        onSuccess: () => {
            props.act_mt_pengaturans()
            toast.success("Data portal berhasil diperbarui!")
        },
        onError: () => {
            toast.error("Gagal memperbarui data portal!", { position: "bottom-center" })
        },
    })

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs">
            <Formik
                enableReinitialize
                initialValues={{
                    logo_url: props.data?.logo_url || "",
                    hero_title: props.data?.hero_title || "",
                    hero_image_url: props.data?.hero_image_url || "",
                }}
                validationSchema={yup.object().shape({
                    logo_url: yup.string().required(),
                    hero_title: yup.string().required(),
                    hero_image_url: yup.string().required(),
                })}
                onSubmit={(values, actions) => {
                    update_pengaturan.mutate(
                        {
                            data: [
                                { type: "logo_url", content: values.logo_url },
                                { type: "hero_title", content: values.hero_title },
                                { type: "hero_image_url", content: values.hero_image_url },
                            ],
                        },
                        {
                            onSettled: () => actions.setSubmitting(false),
                        },
                    )
                }}
            >
                {(formik) => (
                    <form onSubmit={formik.handleSubmit} className="space-y-5 max-w-2xl">
                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-4 items-start">
                            <Label className="sm:pt-2 text-xs font-bold">
                                Logo<span className="text-red-600">*</span>
                            </Label>
                            <div className="sm:col-span-3 w-full">
                                <UploadFile
                                    onChange={(e: any) => {
                                        request_file
                                            .uploadDokumen(e.target.files[0])
                                            .then((data: any) => {
                                                formik.setFieldValue("logo_url", data.data.file)
                                            })
                                            .catch((err: any) => {
                                                if (err?.response?.status === 401) {
                                                    router.visit("/")
                                                }
                                                toast.error("Upload File Failed!", { position: "bottom-center" })
                                            })
                                    }}
                                    reset={() => formik.setFieldValue("logo_url", "")}
                                    file={formik.values.logo_url}
                                    accept=".jpg, .jpeg, .png, .webp, .svg"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-4 items-center">
                            <Label className="text-xs font-bold">
                                Hero Title<span className="text-red-600">*</span>
                            </Label>
                            <Input
                                type="text"
                                className="sm:col-span-3"
                                name="hero_title"
                                value={formik.values.hero_title}
                                onChange={formik.handleChange}
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-4 items-start">
                            <Label className="sm:pt-2 text-xs font-bold">
                                Hero Image<span className="text-red-600">*</span>
                            </Label>
                            <div className="sm:col-span-3 w-full">
                                <UploadFile
                                    onChange={(e: any) => {
                                        request_file
                                            .uploadDokumen(e.target.files[0])
                                            .then((data: any) => {
                                                formik.setFieldValue("hero_image_url", data.data.file)
                                            })
                                            .catch((err: any) => {
                                                if (err?.response?.status === 401) {
                                                    router.visit("/")
                                                }
                                                toast.error("Upload File Failed!", { position: "bottom-center" })
                                            })
                                    }}
                                    reset={() => formik.setFieldValue("hero_image_url", "")}
                                    file={formik.values.hero_image_url}
                                    accept=".jpg, .jpeg, .png, .webp, .svg"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Button
                                type="submit"
                                disabled={formik.isSubmitting || !(formik.dirty && formik.isValid)}
                            >
                                Simpan Data
                            </Button>
                        </div>
                    </form>
                )}
            </Formik>
        </div>
    )
}
