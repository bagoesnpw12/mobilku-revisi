import React, { useEffect, useState } from 'react'
import Webcam from 'react-webcam'
import { Select } from './select-form'
import { Button } from './ui/button'
import { videoConstraints } from '@/configs/webcam'
import clsx from 'clsx'
import { DataURIToBlob } from '@/configs/helpers'
import { Trash2, UploadIcon } from 'lucide-react'

export default function UploadFile({onChange=(file)=>{}, reset=()=>{}, file="", accept=".jpg, .png, .pdf, .doc, .docx, .xls, .xlsx"}){
    
    const [camera, setCamera]=useState("environment")
    const [show_camera, setShowCamera]=useState(false)

    const isImage=()=>{
        const parts=file.split(".")

        if(["jpg", "jpeg", "png", "svg", "webp"].includes(parts.pop())){
            return true
        }
        return false
    }

    const isExternal=()=>{
        if(file.substring(0, 7)=="http://" || file.substring(0, 8)=="https://" || file.includes("/")){
            return true
        }
        return false
    }

    
    //VALUES

    return (
        <>
            <div>
                <label>
                    <div
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground h-8 rounded-md px-3 has-[>svg]:px-2.5"
                    >
                        <UploadIcon /> Upload
                    </div>
                    <input
                        type="file"
                        className="hidden"
                        accept={accept}
                        onChange={onChange}
                    />
                </label>
                {file!=""&&
                    <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="ms-2 size-8"
                        onClick={reset}
                    >
                        <Trash2/>
                    </Button>
                }
            </div>
            <div className="mt-1">
                {file!=""?
                    <>
                        {isImage()?
                            <a 
                                href={!isExternal()?`/storage/${file}`:file} 
                                target="_blank" 
                                className="text-sm text-gray-500 truncate w-full inline-block"
                            >
                                <div className='max-h-[130px] max-w-[200px]'>
                                    <img src={!isExternal()?`/storage/${file}`:file} width={200}/>
                                </div>
                            </a>
                        :
                            <a 
                                href={!isExternal()?`/storage/${file}`:file} 
                                target="_blank" 
                                className="text-sm text-gray-500 truncate w-full inline-block"
                            >
                                {file}
                            </a>
                        }
                    </>
                :
                    <span className="text-sm text-gray-500 truncate w-full inline-block">Tidak ada berkas dipilih!</span>
                }
            </div>
        </>
    )
}
