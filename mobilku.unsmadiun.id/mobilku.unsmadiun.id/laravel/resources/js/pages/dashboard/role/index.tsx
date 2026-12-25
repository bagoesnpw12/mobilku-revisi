import { AppSidebar } from "@/components/app-sidebar"
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar"
import { useMutation, useQuery } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { 
    Shield, 
    ShieldCheck, 
    Users, 
    Key, 
    Plus, 
    Search, 
    Edit2, 
    Trash2, 
    Check, 
    SlidersHorizontal,
    Wrench
} from "lucide-react"
import { request_permission, request_role } from "@/configs/request"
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
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"

const MySwal = withReactContent(swal)

export default function Page() {
    const auth = usePage().props.auth

    const [filter, setFilter] = useState({
        per_page: 15,
        last_page: 0,
        page: 1,
        q: ""
    })
    const [modal_tambah, setModalTambah] = useState({
        open: false,
        data: {
            role: "",
            nama_role: "",
            keterangan: "",
            permissions: []
        }
    })
    const [modal_edit, setModalEdit] = useState({
        open: false,
        data: {}
    })

    // DATA/MUTATION
    const gets_role = useQuery({
        queryKey: ["gets_role", filter],
        queryFn: async () => request_role.gets(filter),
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

    // ACTIONS
    const toggleTambah = () => {
        setModalTambah({
            open: !modal_tambah.open,
            data: {
                role: "",
                nama_role: "",
                keterangan: "",
                permissions: []
            }
        })
    }

    const toggleEdit = (list = {}, show = false) => {
        setModalEdit({
            open: show,
            data: Object.assign({}, list, {})
        })
    }

    const totalRoles = (gets_role.data?.total || 3) + 1 // +1 for Super Admin

    return (
        <SidebarProvider>
            <Head title="Manajemen Peran & Hak Akses — Mobilku UNS Kampus Madiun" />
            <AppSidebar variant="inset" />
            <SidebarInset className="bg-slate-100/70 min-h-screen min-w-0 overflow-x-hidden">
                
                {/* 1. TOP HEADER BAR (Matching Ruangku reference) */}
                <header className="bg-[#0b1a3d] text-white px-4 sm:px-6 py-3.5 border-b border-slate-800 flex items-center justify-between shadow-md">
                    <div className="flex items-center gap-3">
                        <SidebarTrigger className="text-white hover:bg-white/10 hover:text-white p-1.5 rounded-lg transition-colors" />
                        <div className="h-4 w-px bg-slate-700"></div>
                        <div className="flex flex-col">
                            <h1 className="text-sm sm:text-base font-extrabold font-heading text-white tracking-tight leading-tight">
                                Manajemen Peran &amp; Hak Akses
                            </h1>
                            <p className="text-[11px] text-slate-300 font-medium leading-none mt-0.5">
                                Pengaturan Wewenang, Perizinan (Izin), dan Otorisasi Peran Sistem
                            </p>
                        </div>
                    </div>
                </header>

                <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">

                    {/* 2. FOUR KPI STATS CARDS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                        
                        {/* KPI 1: Total Role */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between transition-all hover:shadow-md">
                            <div>
                                <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase font-heading block">
                                    TOTAL ROLE TERDAFTAR
                                </span>
                                <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading mt-1">
                                    {totalRoles}
                                </div>
                                <span className="text-[11px] font-semibold text-blue-600 mt-0.5 block">
                                    Termasuk Super Admin
                                </span>
                            </div>
                            <div className="size-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                                <Shield className="h-6 w-6" />
                            </div>
                        </div>

                        {/* KPI 2: Peran Eksekutif & BMN */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between transition-all hover:shadow-md">
                            <div>
                                <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase font-heading block">
                                    PERAN EKSEKUTIF &amp; BMN
                                </span>
                                <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading mt-1">
                                    Verifikator
                                </div>
                                <span className="text-[11px] font-semibold text-emerald-600 mt-0.5 block">
                                    Penyetuju armada &amp; supir
                                </span>
                            </div>
                            <div className="size-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                                <ShieldCheck className="h-6 w-6" />
                            </div>
                        </div>

                        {/* KPI 3: Peran Akademik */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between transition-all hover:shadow-md">
                            <div>
                                <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase font-heading block">
                                    PERAN AKADEMIK
                                </span>
                                <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading mt-1">
                                    Dosen &amp; Civitas
                                </div>
                                <span className="text-[11px] font-semibold text-indigo-600 mt-0.5 block">
                                    Pemohon &amp; pengguna dinas
                                </span>
                            </div>
                            <div className="size-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100">
                                <Users className="h-6 w-6" />
                            </div>
                        </div>

                        {/* KPI 4: Peran Teknis / Operasional */}
                        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex items-center justify-between transition-all hover:shadow-md">
                            <div>
                                <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase font-heading block">
                                    PERAN TEKNIS / SARPRAS
                                </span>
                                <div className="text-2xl sm:text-3xl font-black text-slate-900 font-heading mt-1">
                                    Driver &amp; Tendik
                                </div>
                                <span className="text-[11px] font-semibold text-amber-600 mt-0.5 block">
                                    Fasilitas &amp; operasional armada
                                </span>
                            </div>
                            <div className="size-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-100">
                                <Key className="h-6 w-6 text-amber-500" />
                            </div>
                        </div>

                    </div>

                    {/* 3. MAIN TABLE CARD */}
                    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-sm space-y-6">
                        
                        {/* Header Row: Search & Add Button */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-slate-100">
                            
                            {/* Search input */}
                            <div className="relative w-full sm:w-80">
                                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                                <input
                                    type="text"
                                    name="q"
                                    placeholder="Cari nama peran atau kode resmi..."
                                    value={filter.q || ''}
                                    onChange={e => {
                                        const val = e.target.value;
                                        setFilter(prev => ({ ...prev, q: val, page: 1 }));
                                    }}
                                    className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all shadow-2xs"
                                />
                            </div>

                            {/* Add Role Button */}
                            {auth.user.permissions.includes("role_add") && (
                                <button
                                    onClick={toggleTambah}
                                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold font-heading text-xs shadow-md transition-all inline-flex items-center gap-1.5 hover:scale-[1.02] cursor-pointer self-end sm:self-auto"
                                >
                                    <Plus className="size-4 stroke-[3]" />
                                    <span>Tambah Peran Baru</span>
                                </button>
                            )}

                        </div>

                        {/* Table Render */}
                        <Table
                            dataSource={gets_role}
                            filter={filter}
                            setFilter={setFilter}
                            toggleEdit={toggleEdit}
                            toggleTambah={toggleTambah}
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

            {/* MODAL DIALOG TAMBAH */}
            <ModalTambah
                data={modal_tambah}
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
        mutationFn: (id) => request_role.delete(id),
        onSuccess: data => {
            queryClient.invalidateQueries({ queryKey: ['gets_role'] })
            toast.success("Peran berhasil dihapus!")
        },
        onError: err => {
            toast.error("Remove Data Failed!", { position: "bottom-center" })
        }
    })

    return (
        <div className="rounded-2xl border border-slate-200 overflow-x-auto shadow-2xs">
            <TablePagination
                dataSource={props.dataSource}
                filter={props.filter}
                setFilter={props.setFilter}
                refreshData={() => queryClient.invalidateQueries({ queryKey: ['gets_role'] })}
                columns={[
                    {
                        headerClassName: "w-[50px] px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider text-center",
                        itemClassName: "font-medium px-4 py-3.5 text-center align-middle text-xs",
                        header: "#",
                        renderItem: (item, idx, page, filter) => (
                            <>{(idx + 1) + ((page - 1) * filter.per_page)}</>
                        )
                    },
                    {
                        headerClassName: "w-[240px] px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider",
                        itemClassName: "px-4 py-3.5 align-middle",
                        header: "Nama, Peran & Identitas",
                        renderItem: (item) => (
                            <div className="flex items-center gap-3">
                                <div className="size-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100 shadow-2xs">
                                    <Key className="size-4" />
                                </div>
                                <div className="grid flex-1 text-left min-w-0">
                                    <span className="font-extrabold text-slate-900 text-xs sm:text-sm font-heading leading-tight truncate">
                                        {item.nama_role}
                                    </span>
                                    <div className="mt-1">
                                        <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-bold text-[10px] font-heading border border-blue-100 uppercase tracking-wider">
                                            {item.role}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )
                    },
                    {
                        headerClassName: "px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider min-w-[200px]",
                        itemClassName: "px-4 py-3.5 align-middle text-xs text-slate-600",
                        header: "Deskripsi Peran",
                        renderItem: (item) => (
                            <span className="text-slate-600 font-medium leading-relaxed">
                                {item.keterangan || 'Otorisasi akses operasional'}
                            </span>
                        )
                    },
                    {
                        headerClassName: "w-[220px] px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider",
                        itemClassName: "px-4 py-3.5 align-middle",
                        header: "Hak Akses (Permissions)",
                        renderItem: (item) => {
                            const count = Array.isArray(item.permissions) ? item.permissions.length : 0;
                            return (
                                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold font-heading">
                                    <ShieldCheck className="size-3.5 text-emerald-600" />
                                    <span>{count} Hak Akses Terpasang</span>
                                </div>
                            )
                        }
                    },
                    {
                        headerClassName: "w-[90px] px-4 py-3.5 bg-slate-50/80 font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider text-center",
                        itemClassName: "px-4 py-3.5 align-middle text-center",
                        header: "Aksi",
                        renderItem: (item) => (
                            <div className="flex items-center justify-center gap-1.5">
                                {auth.user.permissions.includes("role_update") && (
                                    <button
                                        type="button"
                                        title="Edit Peran"
                                        onClick={() => props.toggleEdit(item, true)}
                                        className="size-8 rounded-lg bg-slate-100 hover:bg-amber-50 hover:text-amber-600 flex items-center justify-center text-slate-600 transition-colors"
                                    >
                                        <Edit2 className="size-3.5" />
                                    </button>
                                )}
                                {auth.user.permissions.includes("role_delete") && (
                                    <button
                                        type="button"
                                        title="Hapus Peran"
                                        onClick={() => {
                                            MySwal.fire({
                                                title: "Yakin ingin menghapus peran ini?",
                                                text: "Data yang sudah dihapus tidak dapat dikembalikan. Pengguna dengan peran ini akan dialihkan ke peran default!",
                                                icon: 'warning',
                                                showCancelButton: true,
                                                confirmButtonText: 'Ya, Hapus Data!',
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
    const tambah_data = useMutation({
        mutationFn: params => request_role.add(params),
        onSuccess: data => {
            queryClient.invalidateQueries({ queryKey: ['gets_role'] })
            props.toggle()
            toast.success("Peran baru berhasil ditambahkan!")
        },
        onError: err => {
            if (err.response?.data?.error == "VALIDATION_ERROR")
                toast.error(err.response.data.data, { position: "bottom-center" })
            else
                toast.error("Gagal menambahkan peran!", { position: "bottom-center" })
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
            <ModalDialog className="rounded-3xl overflow-hidden bg-white shadow-2xl max-w-2xl">
                <Formik
                    initialValues={props.data.data}
                    onSubmit={(values, actions) => {
                        tambah_data.mutate(values, {
                            onSettled: () => {
                                actions.setSubmitting(false)
                            }
                        })
                    }}
                    validationSchema={
                        yup.object().shape({
                            role: yup
                                .string()
                                .required("Kode peran wajib diisi")
                                .matches(/^[a-zA-Z_-]+$/, 'Hanya boleh huruf, underscore (_), dan dash (-)')
                                .notOneOf(["admin"]),
                            nama_role: yup.string().required("Nama peran wajib diisi"),
                            keterangan: yup.string().optional(),
                            permissions: yup.array().of(yup.string()).required()
                        })
                    }
                >
                    {formik => (
                        <form onSubmit={formik.handleSubmit}>
                            <ModalHeader closeButton className="p-6 border-b border-slate-100 bg-slate-50/50">
                                <ModalTitle className="text-base sm:text-lg font-black font-heading text-slate-900">
                                    Tambah Peran &amp; Hak Akses
                                </ModalTitle>
                            </ModalHeader>
                            <div className="grid gap-4 p-6 overflow-y-auto max-h-[calc(100vh-220px)] text-xs">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <Label className="text-xs font-bold text-slate-700">Kode Peran (System ID)<span className="text-red-500">*</span></Label>
                                        <Input
                                            placeholder="contoh: driver_operasional"
                                            className="rounded-xl text-xs"
                                            name="role"
                                            value={formik.values.role}
                                            onChange={e => {
                                                const val = e.target.value.replace(/[^a-zA-Z_-]/g, '');
                                                formik.setFieldValue('role', val);
                                            }}
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="text-xs font-bold text-slate-700">Nama Peran Resmi<span className="text-red-500">*</span></Label>
                                        <Input
                                            placeholder="contoh: Driver Kampus"
                                            className="rounded-xl text-xs"
                                            name="nama_role"
                                            value={formik.values.nama_role}
                                            onChange={formik.handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">Keterangan / Deskripsi</Label>
                                    <Textarea
                                        rows={3}
                                        placeholder="Deskripsi tugas dan wewenang peran..."
                                        className="rounded-xl text-xs"
                                        name="keterangan"
                                        value={formik.values.keterangan}
                                        onChange={formik.handleChange}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs font-bold text-slate-700">Otorisasi Hak Akses (Permissions)</Label>
                                    <PermissionForm
                                        data={formik.values.permissions}
                                        setData={data => formik.setFieldValue("permissions", data)}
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

const ModalEdit = (props) => {
    const edit_data = useMutation({
        mutationFn: params => request_role.update(params.id, params),
        onSuccess: data => {
            queryClient.invalidateQueries({ queryKey: ['gets_role'] })
            props.toggle()
            toast.success("Peran berhasil diperbarui!")
        },
        onError: err => {
            if (err.response?.data?.error == "VALIDATION_ERROR")
                toast.error(err.response.data.data, { position: "bottom-center" })
            else
                toast.error("Gagal memperbarui peran!", { position: "bottom-center" })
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
            <ModalDialog className="rounded-3xl overflow-hidden bg-white shadow-2xl max-w-2xl">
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
                            nama_role: yup.string().required("Nama peran wajib diisi"),
                            keterangan: yup.string().optional(),
                            permissions: yup.array().of(yup.string()).required()
                        })
                    }
                >
                    {formik => (
                        <form onSubmit={formik.handleSubmit}>
                            <ModalHeader closeButton className="p-6 border-b border-slate-100 bg-slate-50/50">
                                <ModalTitle className="text-base sm:text-lg font-black font-heading text-slate-900">
                                    Edit Peran &amp; Hak Akses
                                </ModalTitle>
                            </ModalHeader>
                            <div className="grid gap-4 p-6 overflow-y-auto max-h-[calc(100vh-220px)] text-xs">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <Label className="text-xs font-bold text-slate-700">Kode Peran</Label>
                                        <Input
                                            className="rounded-xl text-xs bg-slate-50"
                                            name="role"
                                            value={formik.values.role}
                                            disabled
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <Label className="text-xs font-bold text-slate-700">Nama Peran Resmi<span className="text-red-500">*</span></Label>
                                        <Input
                                            className="rounded-xl text-xs"
                                            name="nama_role"
                                            value={formik.values.nama_role}
                                            onChange={formik.handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-bold text-slate-700">Keterangan / Deskripsi</Label>
                                    <Textarea
                                        rows={3}
                                        className="rounded-xl text-xs"
                                        name="keterangan"
                                        value={formik.values.keterangan}
                                        onChange={formik.handleChange}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs font-bold text-slate-700">Otorisasi Hak Akses (Permissions)</Label>
                                    <PermissionForm
                                        data={formik.values.permissions || []}
                                        setData={data => formik.setFieldValue("permissions", data)}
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

const PermissionForm = ({ data, setData }) => {
    return (
        <div className="grid grid-cols-1 gap-4 w-full p-4 rounded-2xl border border-slate-200 max-h-[350px] overflow-y-auto bg-slate-50/50">

            {/* Pinjam Mobil Permissions */}
            <div className="space-y-2 bg-white p-3 rounded-xl border border-slate-100">
                <h3 className="text-xs font-black font-heading text-slate-800 border-b border-slate-100 pb-1.5">
                    Modul Peminjaman Mobil
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-50">
                        <Checkbox
                            checked={data.includes("pinjam_mobil_all")}
                            onCheckedChange={(checked) => {
                                let new_permissions
                                if (checked) {
                                    new_permissions = [...data.filter(f => !["pinjam_mobil_specific_user"].includes(f)), "pinjam_mobil_all"]
                                } else {
                                    new_permissions = data.filter(f => f != "pinjam_mobil_all")
                                }
                                setData(new_permissions)
                            }}
                        />
                        <span className="text-slate-700">Tampilkan Semua Data Pinjam</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-50">
                        <Checkbox
                            checked={data.includes("pinjam_mobil_specific_user")}
                            onCheckedChange={(checked) => {
                                let new_permissions
                                if (checked) {
                                    new_permissions = [...new Set([...data.filter(f => !["pinjam_mobil_all"].includes(f)), "pinjam_mobil_specific_user"])]
                                } else {
                                    new_permissions = data.filter(f => f != "pinjam_mobil_specific_user")
                                }
                                setData(new_permissions)
                            }}
                        />
                        <span className="text-slate-700">Hanya Data Akun Sendiri</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-50">
                        <Checkbox
                            checked={data.includes("pinjam_mobil_add")}
                            onCheckedChange={(checked) => {
                                let new_permissions = checked ? [...data, "pinjam_mobil_add"] : data.filter(f => f != "pinjam_mobil_add")
                                setData(new_permissions)
                            }}
                        />
                        <span className="text-slate-700">Tambah Permohonan Pinjam</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-50">
                        <Checkbox
                            checked={data.includes("pinjam_mobil_update_status")}
                            onCheckedChange={(checked) => {
                                let new_permissions = checked ? [...data, "pinjam_mobil_update_status"] : data.filter(f => f != "pinjam_mobil_update_status")
                                setData(new_permissions)
                            }}
                        />
                        <span className="text-slate-700">Verifikasi / Setujui Status</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-50">
                        <Checkbox
                            checked={data.includes("pinjam_mobil_delete")}
                            onCheckedChange={(checked) => {
                                let new_permissions = checked ? [...data, "pinjam_mobil_delete"] : data.filter(f => f != "pinjam_mobil_delete")
                                setData(new_permissions)
                            }}
                        />
                        <span className="text-slate-700">Hapus Data Pinjam</span>
                    </label>
                </div>
            </div>

            {/* User Management Permissions */}
            <div className="space-y-2 bg-white p-3 rounded-xl border border-slate-100">
                <h3 className="text-xs font-black font-heading text-slate-800 border-b border-slate-100 pb-1.5">
                    Modul Pengguna &amp; Civitas
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-50">
                        <Checkbox
                            checked={data.includes("user_update")}
                            onCheckedChange={(checked) => {
                                let new_permissions = checked ? [...data, "user_update"] : data.filter(f => f != "user_update")
                                setData(new_permissions)
                            }}
                        />
                        <span className="text-slate-700">Mengubah Profil User</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-50">
                        <Checkbox
                            checked={data.includes("user_role_update")}
                            onCheckedChange={(checked) => {
                                let new_permissions = checked ? [...data, "user_role_update"] : data.filter(f => f != "user_role_update")
                                setData(new_permissions)
                            }}
                        />
                        <span className="text-slate-700">Mengubah Peran/Jabatan User</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-50">
                        <Checkbox
                            checked={data.includes("user_sync")}
                            onCheckedChange={(checked) => {
                                let new_permissions = checked ? [...data, "user_sync"] : data.filter(f => f != "user_sync")
                                setData(new_permissions)
                            }}
                        />
                        <span className="text-slate-700">Tarik/Sync Master Data SSO</span>
                    </label>
                </div>
            </div>

            {/* Role Management Permissions */}
            <div className="space-y-2 bg-white p-3 rounded-xl border border-slate-100">
                <h3 className="text-xs font-black font-heading text-slate-800 border-b border-slate-100 pb-1.5">
                    Modul Peran &amp; Hak Akses
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-50">
                        <Checkbox
                            checked={data.includes("role_add")}
                            onCheckedChange={(checked) => {
                                let new_permissions = checked ? [...data, "role_add"] : data.filter(f => f != "role_add")
                                setData(new_permissions)
                            }}
                        />
                        <span className="text-slate-700">Menambah Role</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-50">
                        <Checkbox
                            checked={data.includes("role_update")}
                            onCheckedChange={(checked) => {
                                let new_permissions = checked ? [...data, "role_update"] : data.filter(f => f != "role_update")
                                setData(new_permissions)
                            }}
                        />
                        <span className="text-slate-700">Mengubah Role</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-50">
                        <Checkbox
                            checked={data.includes("role_delete")}
                            onCheckedChange={(checked) => {
                                let new_permissions = checked ? [...data, "role_delete"] : data.filter(f => f != "role_delete")
                                setData(new_permissions)
                            }}
                        />
                        <span className="text-slate-700">Menghapus Role</span>
                    </label>
                </div>
            </div>

            {/* Pengaturan Permissions */}
            <div className="space-y-2 bg-white p-3 rounded-xl border border-slate-100">
                <h3 className="text-xs font-black font-heading text-slate-800 border-b border-slate-100 pb-1.5">
                    Modul Pengaturan Sistem
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-slate-50">
                        <Checkbox
                            checked={data.includes("pengaturan")}
                            onCheckedChange={(checked) => {
                                let new_permissions = checked ? [...data, "pengaturan"] : data.filter(f => f != "pengaturan")
                                setData(new_permissions)
                            }}
                        />
                        <span className="text-slate-700">Kelola Pengaturan Sistem</span>
                    </label>
                </div>
            </div>

        </div>
    )
}