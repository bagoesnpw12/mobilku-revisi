import { AppSidebar } from "@/components/app-sidebar"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar"
import axios from "axios"
import { useMutation, useQuery } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { ArrowDown, ChevronDown, Edit2, MoreHorizontalIcon, PlusIcon, Trash2, UploadIcon } from "lucide-react"
import { request_file, request_master_user, request_pengaturan, request_pinjam_mobil } from "@/configs/request"
import { Head, router, usePage } from "@inertiajs/react"
import { useEffect, useState } from "react"
import TablePagination from "@/components/widget.table-pagination"
import { toast } from "sonner"
import swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { Select } from "@/components/select-form"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import * as yup from "yup"
import { Formik } from 'formik'
import { Label } from "@/components/ui/label"
import { queryClient } from "@/configs/query_client"
import { Modal, ModalBackdrop, ModalDialog, ModalFooter, ModalHeader, ModalTitle } from "@/components/modal"
import { DatePicker } from "@/components/datepicker"
import UploadFile from "@/components/widget.upload-file"
import { format } from "date-fns"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { ButtonGroup } from "@/components/ui/button-group"
import { Textarea } from "@/components/ui/textarea"

const MySwal=withReactContent(swal)


const options_role=[
    {label:"Pilih Role", value:""},
    {label:"Admin", value:"admin"},
    {label:"User", value:"user"}
]

export default function Page() {
    const auth=usePage().props.auth

    const [pengaturan, setPengaturan]=useState({})
    
    useEffect(()=>{
        act_mt_pengaturans()
    }, [])

    const act_mt_pengaturans=()=>{
        mt_pengaturans.mutate({}, {
            onSuccess:data=>{
                setPengaturan(data.data)
            }
        })
    }

    //DATA/MUTATION
    const mt_pengaturans=useMutation({
        mutationFn:(params)=>request_pengaturan.get(params),
        onError:err=>{
            toast.error("Gets Data Failed!", {position:"bottom-center"})
        }
    })

    //ACTIONS
    // const toggleTambah=()=>{
    //     setModalTambah({
    //         open:!modal_tambah.open,
    //         data:{
    //             user_id:auth.user.id,
    //             tgl_pinjam:"",
    //             jam_mulai:"",
    //             jam_selesai:"",
    //             usulan_surat_tugas:"",
    //             surat_tugas:""
    //         }
    //     })
    // }
    // const toggleEdit=(list={}, show=false)=>{
    //     setModalEdit({
    //         open:show,
    //         data:Object.assign({}, list, {
    //             jam_mulai:list?.jam_mulai&&list.jam_mulai.toString().substring(0, 5),
    //             jam_selesai:list?.jam_selesai&&list.jam_selesai.toString().substring(0, 5)
    //         })
    //     })
    // }

    //VALUES

    return (
        <>
            <SidebarProvider>
                <Head title="Data Pinjam Mobil"/>
                <AppSidebar variant="inset" />
                <SidebarInset>
                    <header className="group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 flex h-12 shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear">
                        <div className="flex items-center gap-2 px-4">
                            <SidebarTrigger className="-ml-1" />
                            <Separator
                                orientation="vertical"
                                className="mr-2 data-[orientation=vertical]:h-4"
                            />
                            <h1 className="text-base font-medium">Pengaturan</h1>
                        </div>
                    </header>
                    <div className="flex flex-1 flex-col gap-4 p-5 pt-0 mt-10">

                        <PengaturanHomepage
                            data={pengaturan}
                            act_mt_pengaturans={act_mt_pengaturans}
                        />

                    </div>
                </SidebarInset>
            </SidebarProvider>
        </>
    )
}

const PengaturanHomepage=(props)=>{

    const update_pengaturan=useMutation({
        mutationFn:params=>request_pengaturan.update(params),
        onSuccess:data=>{
            props.act_mt_pengaturans()
            toast.success("Berhasil mengupdate pengaturan! ", {position:"bottom-center"})
        },
        onError:err=>{
            if(err.response.data?.error=="VALIDATION_ERROR")
                toast.error(err.response.data.data, {position:"bottom-center"})
            else
                toast.error("Update Data Failed! ", {position:"bottom-center"})
        }
    })

    return (
        <>
            <Formik
                initialValues={props.data}
                onSubmit={(values, actions)=>{
                    const data=[
                        {type:"logo_url", content:values.logo_url},
                        {type:"hero_title", content:values.hero_title},
                        {type:"hero_image_url", content:values.hero_image_url}
                    ]

                    update_pengaturan.mutate({data:data}, {
                        onSettled:data=>{
                            actions.setSubmitting(false)
                        }
                    })
                }}
                validationSchema={
                    yup.object().shape({
                        logo_url:yup.string().required(),
                        hero_title:yup.string().required(),
                        hero_image_url:yup.string().required()
                    })
                }
                enableReinitialize
            >
                {formik=>(
                    <form
                        onSubmit={formik.handleSubmit}
                    >
                        <div className="grid gap-4 py-4 px-6 overflow-y-scroll max-w-[600px]">
                            <div className="grid grid-cols-4 gap-4">
                                <Label>
                                    Logo<span className="text-red-800">*</span>
                                </Label>
                                <div className="col-span-3 flex flex-col w-full">
                                    <UploadFile
                                        onChange={e=>{
                                            request_file.uploadDokumen(e.target.files[0])
                                            .then(data=>{
                                                formik.setFieldValue("logo_url", data.data.file)
                                            })
                                            .catch(err=>{
                                                if(err.response.status===401){
                                                    router.visit("/")
                                                }
                                                toast.error("Upload File Failed!", {position:"bottom-center"})
                                            })
                                        }}
                                        reset={()=>formik.setFieldValue("logo_url", "")}
                                        file={formik.values.logo_url}
                                        accept=".jpg, .jpeg, .png, .webp, .svg"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-4 gap-4">
                                <Label>
                                    Hero Title<span className="text-red-800">*</span>
                                </Label>
                                <Input
                                    type="text"
                                    placeholder=""
                                    className="col-span-3"
                                    name="hero_title"
                                    value={formik.values.hero_title}
                                    onChange={formik.handleChange}
                                />
                            </div>
                            <div className="grid grid-cols-4 gap-4">
                                <Label>
                                    Hero Image<span className="text-red-800">*</span>
                                </Label>
                                <div className="col-span-3 flex flex-col w-full">
                                    <UploadFile
                                        onChange={e=>{
                                            request_file.uploadDokumen(e.target.files[0])
                                            .then(data=>{
                                                formik.setFieldValue("hero_image_url", data.data.file)
                                            })
                                            .catch(err=>{
                                                if(err.response.status===401){
                                                    router.visit("/")
                                                }
                                                toast.error("Upload File Failed!", {position:"bottom-center"})
                                            })
                                        }}
                                        reset={()=>formik.setFieldValue("hero_image_url", "")}
                                        file={formik.values.hero_image_url}
                                        accept=".jpg, .jpeg, .png, .webp, .svg"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="px-6 flex max-w-[600px]">
                            <Button 
                                type="submit" 
                                disabled={formik.isSubmitting||!(formik.dirty&&formik.isValid)}
                            >
                                Simpan Data
                            </Button>
                        </div>
                    </form>
                )}
            </Formik>
        </>
    )
}