import { AppSidebar } from "@/components/app-sidebar"
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar"
import { useMutation, useQuery } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { 
    Plus, 
    Calendar, 
    Clock, 
    Car, 
    GraduationCap, 
    FileText, 
    Search, 
    ChevronDown, 
    Edit2, 
    Trash2, 
    Check, 
    X,
    Filter
} from "lucide-react"
import { request_file, request_pinjam_mobil, request_user } from "@/configs/request"
import { Head, router, usePage } from "@inertiajs/react"
import { useEffect, useState } from "react"
import TablePagination from "@/components/widget.table-pagination"
import { toast } from "sonner"
import swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { Select } from "@/components/select-form"
import { Input } from "@/components/ui/input"
import * as yup from "yup"
import { Formik } from 'formik'
import { Label } from "@/components/ui/label"
import { queryClient } from "@/configs/query_client"
import { Modal, ModalBackdrop, ModalDialog, ModalFooter, ModalHeader, ModalTitle } from "@/components/modal"
import { DatePicker } from "@/components/datepicker"
import UploadFile from "@/components/widget.upload-file"
import { format } from "date-fns"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Textarea } from "@/components/ui/textarea"
import { PinjamMobilProgressStepper, PinjamMobilFourCards } from "@/components/pinjam-mobil-workflow"

const MySwal = withReactContent(swal)

const options_sumber_dana_kegiatan = [
    { label: "Pilih Sumber Dana", value: "" },
    { label: "Dana Sireva", value: "dana_sireva" },
    { label: "Dana Hibah", value: "dana_hibah" },
    { label: "Dana Program Studi", value: "dana_program_studi" },
]

export default function Page() {
    const auth = usePage().props.auth
    const [selectedPinjamId, setSelectedPinjamId] = useState<number | null>(null)

    const [filter, setFilter] = useState({
        per_page: 15,
        last_page: 0,
        page: 1,
        user_id: auth.user.permissions.includes("pinjam_mobil_specific_user") ? auth.user.id : "",
        status: "",
        sumber_dana_kegiatan: "",
        q: ""
    })
    const [modal_tambah, setModalTambah] = useState({
        open: false,
        data: {
            user_id: "",
            tgl_pinjam: "",
            jam_mulai: "",
            jam_selesai: "",
            usulan_surat_tugas: "",
            surat_tugas: "",
            sumber_dana_kegiatan: "",
            kegiatan: ""
        }
    })
    const [modal_edit, setModalEdit] = useState({
        open: false,
        data: {}
    })
    const [data_users, setDataUser] = useState([])
    
    useEffect(() => {
        if (!auth.user.permissions.includes("pinjam_mobil_specific_user")) {
            mt_users.mutate({}, {
                onSuccess: data => {
                    setDataUser(data.data)
                }
            })
        } else {
            setDataUser([auth.user])
        }
    }, [])

    const getEnabledData = () => {
        return !auth.user.permissions.includes("pinjam_mobil_specific_user") ? true : (filter.user_id != "" ? true : false)
    }

    // DATA/MUTATION
    const gets_pinjam_mobil = useQuery({
        queryKey: ["gets_pinjam_mobil", filter],
        queryFn: async () => request_pinjam_mobil.gets(filter),
        initialData: {
            data: [],
            last_page: 0,
            first_page: 1,
            current_page: 1,
            total: 0
        },
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        enabled: getEnabledData()
    })

    const mt_users = useMutation({
        mutationFn: (params) => request_user.gets(params),
        onError: err => {
            toast.error("Gets Data Failed!", { position: "bottom-center" })
        }
    })

    // ACTIONS
    const toggleTambah = () => {
        setModalTambah({
            open: !modal_tambah.open,
            data: {
                user_id: filter.user_id,
                tgl_pinjam: "",
                jam_mulai: "",
                jam_selesai: "",
                usulan_surat_tugas: "",
                surat_tugas: "",
                sumber_dana_kegiatan: "",
                kegiatan: ""
            }
        })
    }

    const toggleEdit = (list = {}, show = false) => {
        setModalEdit({
            open: show,
            data: Object.assign({}, list, {
                jam_mulai: list?.jam_mulai && list.jam_mulai.toString().substring(0, 5),
                jam_selesai: list?.jam_selesai && list.jam_selesai.toString().substring(0, 5)
            })
        })
    }

    // VALUES
    const options_user = () => {
        const data = data_users.map(list => {
            return { label: list.name, value: list.id }
        })

        return [{ label: "Pilih Pengguna", value: "" }].concat(data)
    }

    const options_status = () => {
        return [
            { label: "Pilih Status", value: "" },
            { label: "Pending", value: "pending" },
            { label: "Disetujui", value: "approved" },
            { label: "Ditolak", value: "rejected" }
        ]
    }

    return (
        <SidebarProvider>
            <Head title="Peminjaman Mobil Dinas — Mobilku UNS Kampus Madiun" />
            <AppSidebar variant="inset" />
            <SidebarInset className="bg-slate-100/70 min-h-screen min-w-0 overflow-x-hidden">
                
                {/* 1. TOP HEADER BAR (Matching Ruangku reference) */}
                <header className="bg-[#0b1a3d] text-white px-4 sm:px-6 py-3.5 border-b border-slate-800 flex items-center justify-between shadow-md">
                    <div className="flex items-center gap-3">
                        <SidebarTrigger className="text-white hover:bg-white/10 hover:text-white p-1.5 rounded-lg transition-colors" />
                        <div className="h-4 w-px bg-slate-700"></div>
                        <div className="flex flex-col">
                            <h1 className="text-sm sm:text-base font-extrabold font-heading text-white tracking-tight leading-tight">
                                Peminjaman Mobil Dinas
                            </h1>
                            <p className="text-[11px] text-slate-300 font-medium leading-none mt-0.5">
                                Sistem Permohonan, Verifikasi &amp; Jadwal Mobil Dinas UNS
                            </p>
                        </div>
                    </div>

                    {auth.user.permissions.includes("pinjam_mobil_add") && (
                        <button
                            onClick={toggleTambah}
                            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black font-heading text-xs sm:text-sm shadow-md transition-all inline-flex items-center gap-1.5 hover:scale-[1.02] cursor-pointer"
                        >
                            <Plus className="size-4 stroke-[3]" />
                            <span>Tambah Pinjam Mobil</span>
                        </button>
                    )}
                </header>

                <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">

                    {/* 1. PROGRESS STEPPER */}
                    <PinjamMobilProgressStepper
                        items={gets_pinjam_mobil?.data?.data || []}
                        selectedId={selectedPinjamId}
                        onSelectId={setSelectedPinjamId}
                    />

                    {/* 2. MAIN CARD CONTAINER */}
                    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-sm space-y-6">
                        
                        {/* Card Header & Search Bar */}
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b border-slate-100">
                            <div>
                                <h2 className="text-lg sm:text-xl font-black font-heading text-slate-900">
                                    Daftar Peminjaman Mobil Dinas
                                </h2>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    Rekapitulasi jadwal penggunaan mobil dinas, permohonan dinas, dan fasilitas operasional
                                </p>
                            </div>

                            {/* Search input */}
                            <div className="relative w-full md:w-80">
                                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                                <input
                                    type="text"
                                    name="q"
                                    placeholder="Cari kegiatan, nama peminjam..."
                                    value={filter.q || ''}
                                    onChange={e => {
                                        const val = e.target.value;
                                        setFilter(prev => ({ ...prev, q: val, page: 1 }));
                                    }}
                                    className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all shadow-2xs"
                                />
                            </div>
                        </div>

                        {/* Filters Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {!auth.user.permissions.includes("pinjam_mobil_specific_user") && (
                                <div>
                                    <Select
                                        options={options_user()}
                                        value={options_user().find(f => f.value == filter.user_id)}
                                        onChange={e => setFilter(prev => ({ ...prev, user_id: e.value, page: 1 }))}
                                        className="text-xs"
                                    />
                                </div>
                            )}
                            <div>
                                <Select
                                    options={options_status()}
                                    value={options_status().find(f => f.value == filter.status)}
                                    onChange={e => setFilter(prev => ({ ...prev, status: e.value, page: 1 }))}
                                    className="text-xs"
                                />
                            </div>
                            <div>
                                <Select
                                    options={options_sumber_dana_kegiatan}
                                    value={options_sumber_dana_kegiatan.find(f => f.value == filter.sumber_dana_kegiatan)}
                                    onChange={e => setFilter(prev => ({ ...prev, sumber_dana_kegiatan: e.value, page: 1 }))}
                                    className="text-xs"
                                />
                            </div>
                        </div>

                        {/* Table Render */}
                        <Table
                            dataSource={gets_pinjam_mobil}
                            filter={filter}
                            setFilter={setFilter}
                            toggleEdit={toggleEdit}
                            toggleTambah={toggleTambah}
                        />

                    </div>

                    {/* 3. EMPAT KOTAK FITUR TERPADU */}
                    <PinjamMobilFourCards
                        items={gets_pinjam_mobil?.data?.data || []}
                        selectedId={selectedPinjamId}
                        onRefresh={() => gets_pinjam_mobil.refetch()}
                    />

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

            {/* MODAL DIALOG TAMBAH */}
            <ModalTambah
                data={modal_tambah}
                options_user={options_user()}
                toggle={toggleTambah}
            />

            {/* MODAL DIALOG EDIT */}
            <ModalEdit
                data={modal_edit}
                toggle={toggleEdit}
            />
        </SidebarProvider>
    )
}

const Table = (props) => {
    const auth = usePage().props.auth

    // DATA/MUTATION
    const hapus_data = useMutation({
        mutationFn: (id) => request_pinjam_mobil.delete(id),
        onSuccess: data => {
            queryClient.refetchQueries("gets_pinjam_mobil")
            toast.success("Data berhasil dihapus!")
        },
        onError: err => {
            toast.error("Remove Data Failed!", { position: "bottom-center" })
        }
    })

    const update_status = useMutation({
        mutationFn: (params) => request_pinjam_mobil.update_status(params.id, params),
        onSuccess: data => {
            queryClient.refetchQueries("gets_pinjam_mobil")
            toast.success("Status berhasil diperbarui!")
        },
        onError: err => {
            toast.error("Update Data Failed!", { position: "bottom-center" })
        }
    })

    const renderSumberDanaKegiatan = (sumber_dana) => {
        switch (sumber_dana) {
            case "dana_sireva":
                return "Dana Sireva"
            case "dana_hibah":
                return "Dana Hibah"
            case "dana_program_studi":
                return "Dana Program Studi"
            default:
                return "Kegiatan Prodi"
        }
    }

    return (
        <div className="rounded-2xl border border-slate-200 overflow-x-auto shadow-2xs">
            <TablePagination
                dataSource={props.dataSource}
                filter={props.filter}
                setFilter={props.setFilter}
                refreshData={() => queryClient.refetchQueries("gets_pinjam_mobil")}
                columns={[
                    {
                        headerClassName: "w-[140px] px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider",
                        itemClassName: "px-4 py-4 align-middle",
                        header: "Verifikasi Status",
                        renderItem: (item) => (
                            <div>
                                {item.status == "pending" && (
                                    <>
                                        {auth.user.permissions.includes("pinjam_mobil_update_status") ? (
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <button className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition-colors font-heading cursor-pointer">
                                                        <span>Menunggu</span>
                                                        <ChevronDown className="size-3.5" />
                                                    </button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="start" className="rounded-xl shadow-lg border-slate-200">
                                                    <DropdownMenuGroup>
                                                        <DropdownMenuLabel className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                                                            Tindak Lanjut BMN
                                                        </DropdownMenuLabel>
                                                        <DropdownMenuItem
                                                            onClick={() => {
                                                                MySwal.fire({
                                                                    title: "Yakin ingin menyetujui peminjaman ini?",
                                                                    text: "Status akan diubah menjadi Disetujui dan jadwal mobil terpesan.",
                                                                    icon: 'question',
                                                                    showCancelButton: true,
                                                                    confirmButtonText: 'Ya, Setujui!',
                                                                    cancelButtonText: 'Batal',
                                                                    reverseButtons: true,
                                                                    customClass: {
                                                                        popup: "!w-auto !bg-white !rounded-3xl !p-6",
                                                                        title: "!text-lg !font-heading !font-extrabold",
                                                                        confirmButton: "text-white bg-blue-600 hover:bg-blue-700 font-bold rounded-xl text-xs px-5 py-2.5 shadow-sm",
                                                                        cancelButton: "text-slate-700 bg-slate-100 hover:bg-slate-200 font-bold rounded-xl text-xs px-5 py-2.5 mr-2"
                                                                    },
                                                                    buttonsStyling: false
                                                                }).then(result => {
                                                                    if (result.isConfirmed) {
                                                                        update_status.mutate({ id: item.id, status: "approved" })
                                                                    }
                                                                })
                                                            }}
                                                            className="text-emerald-700 font-bold text-xs cursor-pointer"
                                                        >
                                                            <Check className="size-4 mr-2" /> Setujui Permohonan
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem
                                                            onClick={() => {
                                                                MySwal.fire({
                                                                    title: "Tolak permohonan peminjaman ini?",
                                                                    text: "Status akan diubah menjadi Ditolak.",
                                                                    icon: 'warning',
                                                                    showCancelButton: true,
                                                                    confirmButtonText: 'Ya, Tolak!',
                                                                    cancelButtonText: 'Batal',
                                                                    reverseButtons: true,
                                                                    customClass: {
                                                                        popup: "!w-auto !bg-white !rounded-3xl !p-6",
                                                                        title: "!text-lg !font-heading !font-extrabold",
                                                                        confirmButton: "text-white bg-red-600 hover:bg-red-700 font-bold rounded-xl text-xs px-5 py-2.5 shadow-sm",
                                                                        cancelButton: "text-slate-700 bg-slate-100 hover:bg-slate-200 font-bold rounded-xl text-xs px-5 py-2.5 mr-2"
                                                                    },
                                                                    buttonsStyling: false
                                                                }).then(result => {
                                                                    if (result.isConfirmed) {
                                                                        update_status.mutate({ id: item.id, status: "rejected" })
                                                                    }
                                                                })
                                                            }}
                                                            className="text-red-700 font-bold text-xs cursor-pointer"
                                                        >
                                                            <X className="size-4 mr-2" /> Tolak Permohonan
                                                        </DropdownMenuItem>
                                                    </DropdownMenuGroup>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        ) : (
                                            <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 font-heading">
                                                Menunggu
                                            </span>
                                        )}
                                    </>
                                )}
                                {item.status == "approved" && (
                                    <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 font-heading">
                                        Disetujui
                                    </span>
                                )}
                                {item.status == "rejected" && (
                                    <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold bg-red-50 text-red-700 border border-red-200 font-heading">
                                        Ditolak
                                    </span>
                                )}
                            </div>
                        )
                    },
                    {
                        headerClassName: "px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider min-w-[220px]",
                        itemClassName: "px-4 py-4 align-middle",
                        header: "Nama Kegiatan",
                        renderItem: (item) => (
                            <div className="space-y-1">
                                <div className="font-extrabold font-heading text-slate-900 text-xs sm:text-sm leading-tight">
                                    {item.kegiatan}
                                </div>
                                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded inline-block font-heading">
                                    {renderSumberDanaKegiatan(item.sumber_dana_kegiatan)}
                                </div>
                            </div>
                        )
                    },
                    {
                        headerClassName: "w-[190px] px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider",
                        itemClassName: "px-4 py-4 align-middle",
                        header: "Armada & Alokasi",
                        renderItem: (item) => (
                            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                                <div className="size-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                                    <Car className="size-3.5" />
                                </div>
                                <span className="truncate">Toyota Innova Zenix</span>
                            </div>
                        )
                    },
                    {
                        headerClassName: "w-[160px] px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider",
                        itemClassName: "px-4 py-4 align-middle",
                        header: "Hari / Tanggal",
                        renderItem: (item) => (
                            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                                <Calendar className="size-3.5 text-blue-500 shrink-0" />
                                <span>{format(new Date(item.tgl_pinjam), "dd/MM/yyyy")}</span>
                            </div>
                        )
                    },
                    {
                        headerClassName: "w-[170px] px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider",
                        itemClassName: "px-4 py-4 align-middle",
                        header: "Jam Sesi Operasional",
                        renderItem: (item) => (
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50/80 border border-blue-100 text-blue-700 font-bold text-xs font-heading">
                                <Clock className="size-3 text-blue-600" />
                                <span>{item.jam_mulai.toString().substring(0, 5)} - {item.jam_selesai.toString().substring(0, 5)} WIB</span>
                            </div>
                        )
                    },
                    {
                        headerClassName: "w-[180px] px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider",
                        itemClassName: "px-4 py-4 align-middle",
                        header: "Peminjam (PIC)",
                        renderItem: (item) => (
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-800 font-heading">
                                <GraduationCap className="size-4 text-slate-400 shrink-0" />
                                <span className="truncate">{item.user?.name || 'Civitas Kampus'}</span>
                            </div>
                        )
                    },
                    {
                        headerClassName: "w-[90px] px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider text-center",
                        itemClassName: "px-4 py-4 align-middle text-center",
                        header: "Aksi",
                        renderItem: (item) => (
                            <div className="flex items-center justify-center gap-1.5">
                                {item.usulan_surat_tugas && (
                                    <a
                                        href={`/storage/${item.usulan_surat_tugas}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        title="Buka Dokumen PDF"
                                        className="size-8 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-center text-slate-600 transition-colors"
                                    >
                                        <FileText className="size-4" />
                                    </a>
                                )}
                                {item.status == "pending" && auth.user.permissions.includes("pinjam_mobil_update") && (
                                    <button
                                        type="button"
                                        title="Edit Data"
                                        onClick={() => props.toggleEdit(item, true)}
                                        className="size-8 rounded-lg bg-slate-100 hover:bg-amber-50 hover:text-amber-600 flex items-center justify-center text-slate-600 transition-colors"
                                    >
                                        <Edit2 className="size-3.5" />
                                    </button>
                                )}
                                {item.status == "pending" && auth.user.permissions.includes("pinjam_mobil_delete") && (
                                    <button
                                        type="button"
                                        title="Hapus Data"
                                        onClick={() => {
                                            MySwal.fire({
                                                title: "Hapus data peminjaman ini?",
                                                text: "Data yang telah dihapus tidak dapat dikembalikan!",
                                                icon: 'warning',
                                                showCancelButton: true,
                                                confirmButtonText: 'Ya, Hapus!',
                                                cancelButtonText: 'Batal',
                                                reverseButtons: true,
                                                customClass: {
                                                    popup: "!w-auto !bg-white !rounded-3xl !p-6",
                                                    title: "!text-lg !font-heading !font-extrabold",
                                                    confirmButton: "text-white bg-red-600 hover:bg-red-700 font-bold rounded-xl text-xs px-5 py-2.5 shadow-sm",
                                                    cancelButton: "text-slate-700 bg-slate-100 hover:bg-slate-200 font-bold rounded-xl text-xs px-5 py-2.5 mr-2"
                                                },
                                                buttonsStyling: false
                                            }).then(result => {
                                                if (result.isConfirmed) {
                                                    hapus_data.mutate(item.id)
                                                }
                                            })
                                        }}
                                        className="size-8 rounded-lg bg-slate-100 hover:bg-red-50 hover:text-red-600 flex items-center justify-center text-slate-600 transition-colors"
                                    >
                                        <Trash2 className="size-3.5" />
                                    </button>
                                )}
                            </div>
                        )
                    }
                ]}
            />
        </div>
    )
}

const ModalTambah = (props) => {
    const auth = usePage().props.auth

    const tambah_data = useMutation({
        mutationFn: params => request_pinjam_mobil.add(params),
        onSuccess: data => {
            queryClient.refetchQueries("gets_pinjam_mobil")
            props.toggle()
            toast.success("Permohonan pinjam mobil berhasil dikirim!")
        },
        onError: err => {
            if (err.response?.data?.error == "VALIDATION_ERROR")
                toast.error(err.response.data.data, { position: "bottom-center" })
            else
                toast.error("Gagal menambahkan data!", { position: "bottom-center" })
        }
    })

    return (
        <Modal
            open={props.data.open}
            onClose={() => props.toggle()}
            static_backdrop
            transition
            className="transition duration-200 ease-out"
        >
            <ModalBackdrop />
            <ModalDialog className="rounded-3xl overflow-hidden bg-white shadow-2xl max-w-xl">
                <Formik
                    initialValues={props.data.data}
                    onSubmit={(values, actions) => {
                        const new_values = Object.assign({}, values, {
                            tgl_pinjam: format(new Date(values.tgl_pinjam), "yyyy-MM-dd")
                        })

                        tambah_data.mutate(new_values, {
                            onSettled: () => {
                                actions.setSubmitting(false)
                            }
                        })
                    }}
                    validationSchema={
                        yup.object().shape({
                            tgl_pinjam: yup.string().required("Tanggal wajib diisi"),
                            jam_mulai: yup.string().required("Jam mulai wajib diisi"),
                            jam_selesai: yup.string().required("Jam selesai wajib diisi"),
                            kegiatan: yup.string().required("Nama kegiatan wajib diisi"),
                            sumber_dana_kegiatan: yup.string().required("Sumber dana wajib dipilih"),
                            usulan_surat_tugas: yup.string().required("Usulan surat tugas wajib diunggah"),
                            surat_tugas: yup.string().optional()
                        })
                    }
                >
                    {formik => (
                        <form onSubmit={formik.handleSubmit}>
                            <ModalHeader closeButton className="p-6 border-b border-slate-100 bg-slate-50/50">
                                <ModalTitle className="text-base sm:text-lg font-black font-heading text-slate-900">
                                    Form Permohonan Pinjam Mobil
                                </ModalTitle>
                            </ModalHeader>
                            <div className="grid gap-4 p-6 overflow-y-auto max-h-[calc(100vh-220px)] text-xs">
                                {!auth.user.permissions.includes("pinjam_mobil_specific_user") && (
                                    <div className="space-y-1.5">
                                        <Label className="text-xs font-bold text-slate-700">
                                            Nama Peminjam (Civitas)<span className="text-red-500">*</span>
                                        </Label>
                                        <Select
                                            options={props.options_user}
                                            value={props.options_user.find(f => f.value == formik.values.user_id)}
                                            onChange={e => formik.setFieldValue("user_id", e.value)}
                                            className="w-full text-xs"
                                        />
                                    </div>
                                )}
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">
                                        Tanggal Peminjaman Dinas<span className="text-red-500">*</span>
                                    </Label>
                                    <DatePicker
                                        className="w-full text-xs"
                                        date={formik.values.tgl_pinjam}
                                        setDate={(date) => formik.setFieldValue("tgl_pinjam", date)}
                                        placeholder="Pilih tanggal permohonan"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">
                                        Jam Sesi Operasional<span className="text-red-500">*</span>
                                    </Label>
                                    <div className="flex items-center gap-2">
                                        <Input
                                            type="time"
                                            name="jam_mulai"
                                            value={formik.values.jam_mulai}
                                            onChange={formik.handleChange}
                                            className="text-center rounded-xl text-xs"
                                        />
                                        <span className="font-bold text-slate-400">s/d</span>
                                        <Input
                                            type="time"
                                            name="jam_selesai"
                                            value={formik.values.jam_selesai}
                                            onChange={formik.handleChange}
                                            className="text-center rounded-xl text-xs"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">
                                        Nama Kegiatan &amp; Keperluan<span className="text-red-500">*</span>
                                    </Label>
                                    <Textarea
                                        rows={3}
                                        placeholder="Tuliskan tujuan dan keperluan dinas..."
                                        className="w-full rounded-xl text-xs"
                                        name="kegiatan"
                                        value={formik.values.kegiatan}
                                        onChange={formik.handleChange}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">
                                        Sumber Alokasi Dana<span className="text-red-500">*</span>
                                    </Label>
                                    <Select
                                        options={options_sumber_dana_kegiatan}
                                        value={options_sumber_dana_kegiatan.find(f => f.value == formik.values.sumber_dana_kegiatan)}
                                        onChange={e => formik.setFieldValue("sumber_dana_kegiatan", e.value)}
                                        className="w-full text-xs"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">
                                        Usulan Surat Tugas (PDF)<span className="text-red-500">*</span>
                                    </Label>
                                    <UploadFile
                                        onChange={e => {
                                            request_file.uploadDokumen(e.target.files[0])
                                                .then(data => {
                                                    formik.setFieldValue("usulan_surat_tugas", data.data.file)
                                                })
                                                .catch(err => {
                                                    if (err.response?.status === 401) {
                                                        router.visit("/")
                                                    }
                                                    toast.error("Upload Dokumen Gagal!", { position: "bottom-center" })
                                                })
                                        }}
                                        reset={() => formik.setFieldValue("usulan_surat_tugas", "")}
                                        file={formik.values.usulan_surat_tugas}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">
                                        Surat Tugas Resmi (Opsional)
                                    </Label>
                                    <UploadFile
                                        onChange={e => {
                                            request_file.uploadDokumen(e.target.files[0])
                                                .then(data => {
                                                    formik.setFieldValue("surat_tugas", data.data.file)
                                                })
                                                .catch(err => {
                                                    if (err.response?.status === 401) {
                                                        router.visit("/")
                                                    }
                                                    toast.error("Upload Dokumen Gagal!", { position: "bottom-center" })
                                                })
                                        }}
                                        reset={() => formik.setFieldValue("surat_tugas", "")}
                                        file={formik.values.surat_tugas}
                                    />
                                </div>
                            </div>
                            <ModalFooter className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => props.toggle()}
                                    className="rounded-xl text-xs font-bold px-4"
                                >
                                    Batal
                                </Button>
                                <Button 
                                    type="submit" 
                                    disabled={formik.isSubmitting || !(formik.dirty && formik.isValid)}
                                    className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-5"
                                >
                                    Simpan Permohonan
                                </Button>
                            </ModalFooter>
                        </form>
                    )}
                </Formik>
            </ModalDialog>
        </Modal>
    )
}

const ModalEdit = (props) => {
    const edit_data = useMutation({
        mutationFn: params => request_pinjam_mobil.update(params.id, params),
        onSuccess: data => {
            queryClient.refetchQueries("gets_pinjam_mobil")
            props.toggle()
            toast.success("Data berhasil diperbarui!")
        },
        onError: err => {
            if (err.response?.data?.error == "VALIDATION_ERROR")
                toast.error(err.response.data.data, { position: "bottom-center" })
            else
                toast.error("Gagal memperbarui data!", { position: "bottom-center" })
        }
    })

    return (
        <Modal
            open={props.data.open}
            onClose={() => props.toggle()}
            static_backdrop
            transition
            className="transition duration-200 ease-out"
        >
            <ModalBackdrop />
            <ModalDialog className="rounded-3xl overflow-hidden bg-white shadow-2xl max-w-xl">
                <Formik
                    initialValues={props.data.data}
                    onSubmit={(values, actions) => {
                        const new_values = Object.assign({}, values, {
                            tgl_pinjam: format(new Date(values.tgl_pinjam), "yyyy-MM-dd")
                        })

                        edit_data.mutate(new_values, {
                            onSettled: () => {
                                actions.setSubmitting(false)
                            }
                        })
                    }}
                    validationSchema={
                        yup.object().shape({
                            tgl_pinjam: yup.string().required("Tanggal wajib diisi"),
                            jam_mulai: yup.string().required("Jam mulai wajib diisi"),
                            jam_selesai: yup.string().required("Jam selesai wajib diisi"),
                            kegiatan: yup.string().required("Nama kegiatan wajib diisi"),
                            sumber_dana_kegiatan: yup.string().required("Sumber dana wajib dipilih"),
                            usulan_surat_tugas: yup.string().required("Usulan surat tugas wajib diunggah"),
                            surat_tugas: yup.string().optional()
                        })
                    }
                >
                    {formik => (
                        <form onSubmit={formik.handleSubmit}>
                            <ModalHeader closeButton className="p-6 border-b border-slate-100 bg-slate-50/50">
                                <ModalTitle className="text-base sm:text-lg font-black font-heading text-slate-900">
                                    Edit Permohonan Pinjam Mobil
                                </ModalTitle>
                            </ModalHeader>
                            <div className="grid gap-4 p-6 overflow-y-auto max-h-[calc(100vh-220px)] text-xs">
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">
                                        Tanggal Peminjaman Dinas<span className="text-red-500">*</span>
                                    </Label>
                                    <DatePicker
                                        className="w-full text-xs"
                                        date={formik.values.tgl_pinjam}
                                        setDate={(date) => formik.setFieldValue("tgl_pinjam", date)}
                                        placeholder="Pilih tanggal"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">
                                        Jam Sesi Operasional<span className="text-red-500">*</span>
                                    </Label>
                                    <div className="flex items-center gap-2">
                                        <Input
                                            type="time"
                                            name="jam_mulai"
                                            value={formik.values.jam_mulai}
                                            onChange={formik.handleChange}
                                            className="text-center rounded-xl text-xs"
                                        />
                                        <span className="font-bold text-slate-400">s/d</span>
                                        <Input
                                            type="time"
                                            name="jam_selesai"
                                            value={formik.values.jam_selesai}
                                            onChange={formik.handleChange}
                                            className="text-center rounded-xl text-xs"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">
                                        Nama Kegiatan &amp; Keperluan<span className="text-red-500">*</span>
                                    </Label>
                                    <Textarea
                                        rows={3}
                                        className="w-full rounded-xl text-xs"
                                        name="kegiatan"
                                        value={formik.values.kegiatan}
                                        onChange={formik.handleChange}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">
                                        Sumber Alokasi Dana<span className="text-red-500">*</span>
                                    </Label>
                                    <Select
                                        options={options_sumber_dana_kegiatan}
                                        value={options_sumber_dana_kegiatan.find(f => f.value == formik.values.sumber_dana_kegiatan)}
                                        onChange={e => formik.setFieldValue("sumber_dana_kegiatan", e.value)}
                                        className="w-full text-xs"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">
                                        Usulan Surat Tugas (PDF)<span className="text-red-500">*</span>
                                    </Label>
                                    <UploadFile
                                        onChange={e => {
                                            request_file.uploadDokumen(e.target.files[0])
                                                .then(data => {
                                                    formik.setFieldValue("usulan_surat_tugas", data.data.file)
                                                })
                                                .catch(err => {
                                                    if (err.response?.status === 401) {
                                                        router.visit("/")
                                                    }
                                                    toast.error("Upload File Gagal!", { position: "bottom-center" })
                                                })
                                        }}
                                        reset={() => formik.setFieldValue("usulan_surat_tugas", "")}
                                        file={formik.values.usulan_surat_tugas}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">
                                        Surat Tugas Resmi
                                    </Label>
                                    <UploadFile
                                        onChange={e => {
                                            request_file.uploadDokumen(e.target.files[0])
                                                .then(data => {
                                                    formik.setFieldValue("surat_tugas", data.data.file)
                                                })
                                                .catch(err => {
                                                    if (err.response?.status === 401) {
                                                        router.visit("/")
                                                    }
                                                    toast.error("Upload File Gagal!", { position: "bottom-center" })
                                                })
                                        }}
                                        reset={() => formik.setFieldValue("surat_tugas", "")}
                                        file={formik.values.surat_tugas}
                                    />
                                </div>
                            </div>
                            <ModalFooter className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => props.toggle()}
                                    className="rounded-xl text-xs font-bold px-4"
                                >
                                    Batal
                                </Button>
                                <Button 
                                    type="submit" 
                                    disabled={formik.isSubmitting || !(formik.dirty && formik.isValid)}
                                    className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-5"
                                >
                                    Simpan Perubahan
                                </Button>
                            </ModalFooter>
                        </form>
                    )}
                </Formik>
            </ModalDialog>
        </Modal>
    )
}