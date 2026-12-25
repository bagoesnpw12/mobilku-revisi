import { AppSidebar } from "@/components/app-sidebar"
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar"
import { useMutation, useQuery } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { 
    Users, 
    GraduationCap, 
    ShieldCheck, 
    CheckCircle2, 
    RefreshCcw, 
    Search, 
    Mail, 
    Phone, 
    LockKeyhole, 
    Edit2, 
    ChevronRight,
    ExternalLink
} from "lucide-react"
import { request_role, request_user } from "@/configs/request"
import { Head, usePage } from "@inertiajs/react"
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

const MySwal = withReactContent(swal)

interface Props {
    totalUsersCount?: number;
    totalDosenCount?: number;
    totalAdminCount?: number;
}

export default function Page({ totalUsersCount = 26, totalDosenCount = 14, totalAdminCount = 3 }: Props) {
    const auth = usePage().props.auth

    const [filter, setFilter] = useState({
        per_page: 15,
        last_page: 0,
        page: 1,
        role: "",
        q: "",
        status: "",
        tipe_user: ""
    })
    const [modal_edit, setModalEdit] = useState({
        open: false,
        data: {}
    })
    const [modal_edit_role, setModalEditRole] = useState({
        open: false,
        data: {}
    })
    const [modal_sync, setModalSync] = useState({
        open: false
    })
    const [data_program_studis, setDataProgramStudi] = useState([])
    const [roles, setRole] = useState([])

    useEffect(() => {
        mt_roles.mutate({}, {
            onSuccess: data => {
                setRole(data.data)
            }
        })
    }, [])

    // DATA/MUTATION
    const gets_user = useQuery({
        queryKey: ["gets_user", filter],
        queryFn: async () => request_user.gets(filter),
        initialData: {
            data: [],
            last_page: 0,
            first_page: 1,
            current_page: 1,
            total: 0
        },
        refetchOnWindowFocus: false,
        refetchOnReconnect: false
    })

    const mt_roles = useMutation({
        mutationFn: (params) => request_role.gets(params),
        onError: err => {
            toast.error("Gets Data Failed!", { position: "bottom-center" })
        }
    })

    // ACTIONS
    const toggleEdit = (list = {}, show = false) => {
        setModalEdit({
            open: show,
            data: Object.assign({}, list, {
                password: ""
            })
        })
    }

    const toggleEditRole = (list = {}, show = false) => {
        setModalEditRole({
            open: show,
            data: Object.assign({}, list, {
                permissions: show ? (['', 'admin'].includes(list.role) ? [] : options_role().filter(f => f.value == list.role)[0]?.permissions) : []
            })
        })
    }

    const toggleSync = () => {
        setModalSync({
            open: !modal_sync.open
        })
    }

    // VALUES
    const options_program_studi = () => {
        const data = data_program_studis.map(list => {
            return { label: list.nama_program_studi, value: list.id }
        })
        return [{ label: "Pilih Program Studi", value: "" }].concat(data)
    }

    const options_role = () => {
        const data = roles.map(list => {
            return { label: list.nama_role, value: list.role, permissions: list.permissions }
        })

        return [{ label: "Semua Peran Pengguna", value: "", permissions: [] }, { label: "Super Admin", value: "admin", permissions: [] }].concat(data)
    }

    return (
        <SidebarProvider>
            <Head title="Manajemen Pengguna — Mobilku UNS Kampus Madiun" />
            <AppSidebar variant="inset" />
            <SidebarInset className="bg-slate-100/70 min-h-screen min-w-0 overflow-x-hidden">
                
                {/* 1. TOP HEADER BAR (Matching Ruangku reference) */}
                <header className="bg-[#0b1a3d] text-white px-4 sm:px-6 py-3.5 border-b border-slate-800 flex items-center justify-between shadow-md">
                    <div className="flex items-center gap-3">
                        <SidebarTrigger className="text-white hover:bg-white/10 hover:text-white p-1.5 rounded-lg transition-colors" />
                        <div className="h-4 w-px bg-slate-700"></div>
                        <div className="flex flex-col">
                            <h1 className="text-sm sm:text-base font-extrabold font-heading text-white tracking-tight leading-tight">
                                Manajemen Pengguna &amp; Dosen
                            </h1>
                            <p className="text-[11px] text-slate-300 font-medium leading-none mt-0.5">
                                Pengelolaan Akun Civitas Akademika, Tenaga Pendidik, dan Otorisasi Peran Sistem
                            </p>
                        </div>
                    </div>
                </header>

                <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">

                    {/* 2. FOUR KPI STATS CARDS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                        
                        {/* KPI 1: Total Akun */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between transition-all hover:shadow-md">
                            <div>
                                <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase font-heading block">
                                    TOTAL AKUN TERDAFTAR
                                </span>
                                <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading mt-1">
                                    {gets_user.data?.total || totalUsersCount}
                                </div>
                                <span className="text-[11px] font-semibold text-blue-600 mt-0.5 block">
                                    Pengguna aktif sistem
                                </span>
                            </div>
                            <div className="size-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                                <Users className="h-6 w-6" />
                            </div>
                        </div>

                        {/* KPI 2: Dosen */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between transition-all hover:shadow-md">
                            <div>
                                <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase font-heading block">
                                    TENAGA PENDIDIK (DOSEN)
                                </span>
                                <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading mt-1">
                                    {totalDosenCount} Dosen
                                </div>
                                <span className="text-[11px] font-semibold text-emerald-600 mt-0.5 block">
                                    Pengampu kegiatan &amp; dinas
                                </span>
                            </div>
                            <div className="size-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                                <GraduationCap className="h-6 w-6" />
                            </div>
                        </div>

                        {/* KPI 3: Admin & BMN */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between transition-all hover:shadow-md">
                            <div>
                                <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase font-heading block">
                                    ADMINISTRATOR &amp; BMN
                                </span>
                                <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading mt-1">
                                    {totalAdminCount} Pengelola
                                </div>
                                <span className="text-[11px] font-semibold text-indigo-600 mt-0.5 block">
                                    Verifikator armada &amp; sopir
                                </span>
                            </div>
                            <div className="size-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100">
                                <ShieldCheck className="h-6 w-6" />
                            </div>
                        </div>

                        {/* KPI 4: Status SSO */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between transition-all hover:shadow-md">
                            <div>
                                <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase font-heading block">
                                    STATUS SSO KAMPUS
                                </span>
                                <div className="text-2xl sm:text-3xl font-black text-emerald-700 font-heading mt-1">
                                    Tersinkronisasi
                                </div>
                                <span className="text-[11px] font-semibold text-amber-600 mt-0.5 block">
                                    &bull; SSO UNS Madiun Terhubung
                                </span>
                            </div>
                            <div className="size-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-100">
                                <CheckCircle2 className="h-6 w-6 text-amber-500" />
                            </div>
                        </div>

                    </div>

                    {/* 3. MAIN TABLE CARD */}
                    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-sm space-y-6">
                        
                        {/* Filter Bar & Search */}
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pb-2 border-b border-slate-100">
                            
                            <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                                {/* Search input */}
                                <div className="relative w-full sm:w-80">
                                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                                    <input
                                        type="text"
                                        name="q"
                                        placeholder="Cari nama, email, nama pengguna, NIP..."
                                        value={filter.q || ''}
                                        onChange={e => {
                                            const val = e.target.value;
                                            setFilter(prev => ({ ...prev, q: val, page: 1 }));
                                        }}
                                        className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all shadow-2xs"
                                    />
                                </div>

                                {/* Role Filter Select */}
                                <div className="w-full sm:w-56">
                                    <Select
                                        options={options_role()}
                                        value={options_role().find(f => f.value == filter.role)}
                                        onChange={e => setFilter(prev => ({ ...prev, role: e.value, page: 1 }))}
                                        className="text-xs"
                                    />
                                </div>
                            </div>

                            {/* Sync SSO Button */}
                            {auth.user.permissions.includes("user_sync") && (
                                <button
                                    onClick={toggleSync}
                                    className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-bold font-heading text-xs border border-slate-200 shadow-2xs transition-all inline-flex items-center gap-2 cursor-pointer self-end lg:self-auto"
                                >
                                    <RefreshCcw className="size-3.5 text-blue-600" />
                                    <span>Tarik Data SSO / Dosen</span>
                                </button>
                            )}

                        </div>

                        {/* Table Render */}
                        <Table
                            dataSource={gets_user}
                            filter={filter}
                            options_role={options_role()}
                            setFilter={setFilter}
                            toggleEdit={toggleEdit}
                            toggleEditRole={toggleEditRole}
                            toggleSync={toggleSync}
                        />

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

            {/* MODAL DIALOG EDIT */}
            <ModalEdit
                data={modal_edit}
                toggle={toggleEdit}
                options_role={options_role()}
            />
            <ModalEditRole
                data={modal_edit_role}
                toggle={toggleEditRole}
                options_program_studi={options_program_studi()}
                options_role={options_role()}
            />

            {/* MODAL SYNC */}
            <ModalSync
                data={modal_sync}
                toggle={toggleSync}
            />
        </SidebarProvider>
    )
}

const Table = (props) => {
    const auth = usePage().props.auth

    const getRoleBadge = (role, data_role) => {
        if (role === "admin" || role === "superadmin") {
            return (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200 font-heading">
                    Super Admin
                </span>
            )
        }
        if (role === "dosen" || role === "dosis" || data_role?.nama_role?.toLowerCase().includes("dosen")) {
            return (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 font-heading">
                    Dosen
                </span>
            )
        }
        if (role === "tendik" || data_role?.nama_role?.toLowerCase().includes("tendik")) {
            return (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200 font-heading">
                    Tendik
                </span>
            )
        }
        if (role === "bmn" || data_role?.nama_role?.toLowerCase().includes("bmn")) {
            return (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 font-heading">
                    BMN
                </span>
            )
        }
        if (data_role?.nama_role) {
            return (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200 font-heading">
                    {data_role.nama_role}
                </span>
            )
        }
        return (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-50 text-slate-500 border border-slate-200">
                Civitas
            </span>
        )
    }

    return (
        <div className="rounded-2xl border border-slate-200 overflow-x-auto shadow-2xs">
            <TablePagination
                dataSource={props.dataSource}
                filter={props.filter}
                setFilter={props.setFilter}
                refreshData={() => queryClient.invalidateQueries({ queryKey: ['gets_user'] })}
                columns={[
                    {
                        headerClassName: "w-[50px] px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider text-center",
                        itemClassName: "font-medium px-4 py-3 text-center align-middle text-xs",
                        header: "#",
                        renderItem: (item, idx, page, filter) => (
                            <>{(idx + 1) + ((page - 1) * filter.per_page)}</>
                        )
                    },
                    {
                        headerClassName: "px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider min-w-[240px]",
                        itemClassName: "px-4 py-3 align-middle",
                        header: "Profil Pengguna",
                        renderItem: (item) => {
                            const initial = item.name ? item.name.charAt(0).toUpperCase() : 'U';
                            return (
                                <div className="flex items-center gap-3">
                                    <div className="size-8 rounded-full bg-[#1e3a8a] text-white font-black text-xs flex items-center justify-center shrink-0 shadow-2xs font-heading">
                                        {initial}
                                    </div>
                                    <div className="grid flex-1 text-left min-w-0">
                                        <span className="font-extrabold text-slate-900 text-xs sm:text-sm font-heading leading-tight truncate">
                                            {item.name}
                                        </span>
                                        <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5 truncate">
                                            <Mail className="size-3 text-slate-400 shrink-0" />
                                            <span className="truncate">{item.email}</span>
                                        </div>
                                    </div>
                                </div>
                            )
                        }
                    },
                    {
                        headerClassName: "w-[170px] px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider",
                        itemClassName: "px-4 py-3 align-middle",
                        header: "Nama pengguna / NIP",
                        renderItem: (item) => (
                            <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold text-xs font-heading">
                                {item.username}
                            </span>
                        )
                    },
                    {
                        headerClassName: "w-[140px] px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider",
                        itemClassName: "px-4 py-3 align-middle",
                        header: "Peran/Tugas",
                        renderItem: (item) => (
                            <>{getRoleBadge(item.role, item.data_role)}</>
                        )
                    },
                    {
                        headerClassName: "w-[190px] px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider",
                        itemClassName: "px-4 py-3 align-middle",
                        header: "Kontak WhatsApp",
                        renderItem: (item) => (
                            <div className="flex items-center gap-1.5 text-xs text-slate-700">
                                <Phone className="size-3.5 text-emerald-600 shrink-0" />
                                <span>{item.no_wa ? item.no_wa : '-'}</span>
                            </div>
                        )
                    },
                    {
                        headerClassName: "w-[90px] px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider text-center",
                        itemClassName: "px-4 py-3 align-middle text-center",
                        header: "Aksi",
                        renderItem: (item) => (
                            <div className="flex items-center justify-center gap-1.5">
                                {(item.role != "admin" && auth.user.permissions.includes("user_role_update")) && (
                                    <button
                                        type="button"
                                        title="Ubah Peran / Hak Akses"
                                        onClick={() => props.toggleEditRole(item, true)}
                                        className="size-8 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 flex items-center justify-center text-slate-600 transition-colors"
                                    >
                                        <LockKeyhole className="size-3.5" />
                                    </button>
                                )}
                                {auth.user.permissions.includes("user_update") && (
                                    <button
                                        type="button"
                                        title="Edit Data Pengguna"
                                        onClick={() => props.toggleEdit(item, true)}
                                        className="size-8 rounded-lg bg-slate-100 hover:bg-amber-50 hover:text-amber-600 flex items-center justify-center text-slate-600 transition-colors"
                                    >
                                        <Edit2 className="size-3.5" />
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

const ModalEdit = (props) => {
    const edit_data = useMutation({
        mutationFn: params => request_user.update(params.id, params),
        onSuccess: data => {
            queryClient.invalidateQueries({ queryKey: ['gets_user'] })
            props.toggle()
            toast.success("Data pengguna berhasil diperbarui!")
        },
        onError: err => {
            if (err.response?.data?.error == "VALIDATION_ERROR")
                toast.error(err.response.data.data, { position: "bottom-center" })
            else
                toast.error("Gagal memperbarui data pengguna!", { position: "bottom-center" })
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
                        edit_data.mutate(values, {
                            onSettled: () => {
                                actions.setSubmitting(false)
                            }
                        })
                    }}
                    validationSchema={
                        yup.object().shape({
                            username: yup.string().required("Username wajib diisi"),
                            password: yup.string().optional(),
                            name: yup.string().required("Nama lengkap wajib diisi"),
                            no_wa: yup.string().required("No. WA wajib diisi"),
                            email: yup.string().email("Format email salah").required("Email wajib diisi"),
                        })
                    }
                >
                    {formik => (
                        <form onSubmit={formik.handleSubmit}>
                            <ModalHeader closeButton className="p-6 border-b border-slate-100 bg-slate-50/50">
                                <ModalTitle className="text-base sm:text-lg font-black font-heading text-slate-900">
                                    Edit Profil Pengguna
                                </ModalTitle>
                            </ModalHeader>
                            <div className="grid gap-4 p-6 overflow-y-auto max-h-[calc(100vh-220px)] text-xs">
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">Role Pengguna</Label>
                                    <Select
                                        options={props.options_role}
                                        value={props.options_role.find(f => f.value == formik.values.role)}
                                        isDisabled
                                        className="text-xs"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">Username / NIP<span className="text-red-500">*</span></Label>
                                    <Input
                                        className="rounded-xl text-xs"
                                        name="username"
                                        value={formik.values.username}
                                        onChange={formik.handleChange}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">Password Baru</Label>
                                    <Input
                                        type="password"
                                        placeholder="Kosongkan jika tidak ingin mengubah password"
                                        className="rounded-xl text-xs"
                                        name="password"
                                        value={formik.values.password}
                                        onChange={formik.handleChange}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">Nama Lengkap<span className="text-red-500">*</span></Label>
                                    <Input
                                        className="rounded-xl text-xs"
                                        name="name"
                                        value={formik.values.name}
                                        onChange={formik.handleChange}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">No. WhatsApp<span className="text-red-500">*</span></Label>
                                    <Input
                                        className="rounded-xl text-xs"
                                        name="no_wa"
                                        value={formik.values.no_wa}
                                        onChange={formik.handleChange}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">Alamat E-Mail<span className="text-red-500">*</span></Label>
                                    <Input
                                        type="email"
                                        className="rounded-xl text-xs"
                                        name="email"
                                        value={formik.values.email}
                                        onChange={formik.handleChange}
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

const ModalEditRole = (props) => {
    const edit_data = useMutation({
        mutationFn: params => request_user.update_role(params.id, params),
        onSuccess: data => {
            queryClient.invalidateQueries({ queryKey: ['gets_user'] })
            props.toggle()
            toast.success("Peran pengguna berhasil diperbarui!")
        },
        onError: err => {
            if (err.response?.data?.error == "VALIDATION_ERROR")
                toast.error(err.response.data.data, { position: "bottom-center" })
            else
                toast.error("Gagal memperbarui peran pengguna!", { position: "bottom-center" })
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
            <ModalDialog className="rounded-3xl overflow-hidden bg-white shadow-2xl max-w-md">
                <Formik
                    initialValues={props.data.data}
                    onSubmit={(values, actions) => {
                        const new_values = Object.assign({}, values, {
                            permissions: undefined
                        })

                        edit_data.mutate(new_values, {
                            onSettled: () => {
                                actions.setSubmitting(false)
                            }
                        })
                    }}
                    validationSchema={
                        yup.object().shape({
                            role: yup.string().required("Peran wajib dipilih"),
                            program_studi_id: yup.string().when('permissions', {
                                is: (val) => val.includes("specific_prodi"),
                                then: (schema) => schema.required("Program studi wajib dipilih"),
                                otherwise: (schema) => schema.notRequired()
                            })
                        })
                    }
                >
                    {formik => (
                        <form onSubmit={formik.handleSubmit}>
                            <ModalHeader closeButton className="p-6 border-b border-slate-100 bg-slate-50/50">
                                <ModalTitle className="text-base sm:text-lg font-black font-heading text-slate-900">
                                    Otorisasi Peran &amp; Akses
                                </ModalTitle>
                            </ModalHeader>
                            <div className="grid gap-4 p-6 text-xs">
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">Peran / Jabatan<span className="text-red-500">*</span></Label>
                                    <Select
                                        options={props.options_role.filter(f => f.value != "admin")}
                                        value={props.options_role.filter(f => f.value != "admin").find(f => f.value == formik.values.role)}
                                        onChange={e => {
                                            const permissions = props.options_role.filter(f => f.value == e.value)[0]?.permissions
                                            formik.setValues(
                                                Object.assign({}, formik.values, {
                                                    role: e.value,
                                                    permissions: permissions,
                                                    program_studi_id: permissions?.includes("specific_prodi") ? "" : undefined
                                                })
                                            )
                                        }}
                                        className="text-xs"
                                    />
                                </div>
                                {formik.values.permissions?.includes("specific_prodi") && (
                                    <div className="space-y-1.5">
                                        <Label className="text-xs font-bold text-slate-700">Program Studi<span className="text-red-500">*</span></Label>
                                        <Select
                                            options={props.options_program_studi}
                                            value={props.options_program_studi.find(f => f.value == formik.values.program_studi_id)}
                                            onChange={e => formik.setFieldValue("program_studi_id", e.value)}
                                            className="text-xs"
                                        />
                                    </div>
                                )}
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
                                    Simpan Peran
                                </Button>
                            </ModalFooter>
                        </form>
                    )}
                </Formik>
            </ModalDialog>
        </Modal>
    )
}

const ModalSync = (props) => {
    const [response, setResponse] = useState({ status: "idle", data: {} })

    const edit_data = useMutation({
        mutationFn: () => request_user.sync_master_data(),
        onError: err => {
            if (err.response?.data?.error == "VALIDATION_ERROR")
                toast.error(err.response.data.data, { position: "bottom-center" })
            else
                toast.error("Gagal sinkronisasi data master!", { position: "bottom-center" })
        }
    })

    return (
        <Modal
            open={props.data.open}
            onClose={() => {
                queryClient.invalidateQueries({ queryKey: ['gets_user'] })
                props.toggle()
            }}
            static_backdrop
            transition
            className="transition duration-200 ease-out"
        >
            <ModalBackdrop />
            <ModalDialog className="rounded-3xl overflow-hidden bg-white shadow-2xl max-w-lg">
                <Formik
                    initialValues={{}}
                    onSubmit={(values, actions) => {
                        setResponse({ status: "idle", data: {} })

                        edit_data.mutate({}, {
                            onSettled: () => {
                                actions.setSubmitting(false)
                            },
                            onSuccess: data => {
                                setResponse({ status: "success", data: data.data })
                            }
                        })
                    }}
                >
                    {formik => (
                        <form onSubmit={formik.handleSubmit}>
                            <ModalHeader closeButton className="p-6 border-b border-slate-100 bg-slate-50/50">
                                <ModalTitle className="text-base sm:text-lg font-black font-heading text-slate-900">
                                    Sinkronisasi Data SSO UNS
                                </ModalTitle>
                            </ModalHeader>
                            <div className="grid gap-4 p-6 text-xs text-slate-600">
                                <p className="leading-relaxed">
                                    Sinkronisasi akan memperbarui daftar akun civitas, dosen, dan staf dari server pusat <strong>Master Data SSO UNS Madiun</strong> ke database lokal secara otomatis.
                                </p>
                                {response.status != "idle" && (
                                    <div className="flex flex-col p-4 bg-slate-100 rounded-2xl space-y-1">
                                        <div className="text-emerald-700 font-bold">
                                            ✓ Sukses Disinkronkan: <strong>{response.data.success_count}/{response.data.total_data} Akun</strong>
                                        </div>
                                        {response.data.fail?.length > 0 && (
                                            <div className="text-xs text-slate-500 pt-1">
                                                Dilewati: [{response.data.fail.join(", ")}] (sudah terdaftar sebagai admin lokal).
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                            <ModalFooter className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => props.toggle()}
                                    className="rounded-xl text-xs font-bold px-4"
                                >
                                    Tutup
                                </Button>
                                <Button 
                                    type="submit" 
                                    disabled={formik.isSubmitting}
                                    className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-5"
                                >
                                    {formik.isSubmitting ? "Sinkronisasi..." : "Mulai Sinkronisasi"}
                                </Button>
                            </ModalFooter>
                        </form>
                    )}
                </Formik>
            </ModalDialog>
        </Modal>
    )
}