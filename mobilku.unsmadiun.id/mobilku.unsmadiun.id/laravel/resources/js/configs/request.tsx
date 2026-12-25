import axios from "axios"

//MASTER DATA
export const URL_MASTER_DATA=import.meta.env.VITE_URL_MASTER_DATA

// export const client_master=axios.create({
//     baseURL:URL_MASTER_DATA,
//     withCredentials:true
// })

// export const request_master_user={
//     add:async(params={})=>{
//         return await client_master.post("/api/users", params).then(res=>res.data)
//     },
//     update:async(id, params)=>{
//         return await client_master.put(`/api/users/${id}`, params).then(res=>res.data)
//     },
//     delete:async(id)=>{
//         return await client_master.delete(`/api/users/${id}`).then(res=>res.data)
//     },
//     get:async(id)=>{
//         return await client_master.get(`/api/users/${id}`).then(res=>res.data)
//     },
//     gets:async(params={})=>{
//         return await client_master.get("/api/users", {
//             params:params
//         })
//         .then(res=>res.data)
//     }
// }

//AUTH
export const auth_request={
    login:async (params={})=>{
        return await axios.post("/login_userpass", params).then(res=>res.data)
    },
    logout:async ()=>{
        return await axios.post("/logout").then(res=>res.data)
    }
}


//FILE
export const request_file={
    uploadAvatar:async file=>{
        let formData=new FormData()
        formData.append("image", file)

        return await axios.post("/api/file/upload_avatar", formData, {
            headers:{
                'content-type':"multipart/form-data"
            }
        })
        .then(res=>res.data)
    },
    uploadDokumen:async (file, filename="")=>{
        let formData=new FormData()
        let name=filename!=""?filename:file.name
        formData.append("dokumen", file, name)

        return await axios.post("/api/file/upload", formData, {
            headers:{
                'content-type':"multipart/form-data"
            }
        })
        .then(res=>res.data)
    }
}

//PENGATURAN
export const request_pengaturan={
    update:async(params)=>{
        return await axios.put(`/api/pengaturans`, params).then(res=>res.data)
    },
    get:async(params={})=>{
        return await axios.get("/api/pengaturans")
        .then(res=>res.data)
    },
}

//ROLE
export const request_role={
    add:async(params={})=>{
        return await axios.post("/api/roles", params).then(res=>res.data)
    },
    update:async(id, params)=>{
        return await axios.put(`/api/roles/${id}`, params).then(res=>res.data)
    },
    delete:async(id)=>{
        return await axios.delete(`/api/roles/${id}`).then(res=>res.data)
    },
    get:async(id)=>{
        return await axios.get(`/api/roles/${id}`).then(res=>res.data)
    },
    gets:async(params={})=>{
        return await axios.get("/api/roles", {
            params:params
        })
        .then(res=>res.data)
    },
}

//USER
export const request_user={
    add:async(params={})=>{
        return await axios.post("/api/users", params).then(res=>res.data)
    },
    update:async(id, params)=>{
        return await axios.put(`/api/users/${id}`, params).then(res=>res.data)
    },
    update_role:async(id, params)=>{
        return await axios.put(`/api/users/role/${id}`, params).then(res=>res.data)
    },
    sync_master_data:async()=>{
        return await axios.put(`/api/users/actions/sync_master_data`).then(res=>res.data)
    },
    delete:async(id)=>{
        return await axios.delete(`/api/users/${id}`).then(res=>res.data)
    },
    get:async(id)=>{
        return await axios.get(`/api/users/${id}`).then(res=>res.data)
    },
    gets:async(params={})=>{
        return await axios.get("/api/users", {
            params:params
        })
        .then(res=>res.data)
    },
}

//PINJAM MOBIL
export const request_pinjam_mobil={
    add:async(params={})=>{
        return await axios.post("/api/pinjam_mobils", params).then(res=>res.data)
    },
    update:async(id, params)=>{
        return await axios.put(`/api/pinjam_mobils/${id}`, params).then(res=>res.data)
    },
    update_status:async(id, params)=>{
        return await axios.put(`/api/pinjam_mobils/actions/update_status/${id}`, params).then(res=>res.data)
    },
    pilih_mobil:async(id, params)=>{
        return await axios.put(`/api/pinjam_mobils/actions/pilih_mobil/${id}`, params).then(res=>res.data)
    },
    update_kondisi_awal:async(id, params)=>{
        return await axios.put(`/api/pinjam_mobils/actions/kondisi_awal/${id}`, params).then(res=>res.data)
    },
    selesai:async(id, params)=>{
        return await axios.put(`/api/pinjam_mobils/actions/selesai/${id}`, params).then(res=>res.data)
    },
    delete:async(id)=>{
        return await axios.delete(`/api/pinjam_mobils/${id}`).then(res=>res.data)
    },
    get:async(id)=>{
        return await axios.get(`/api/pinjam_mobils/${id}`).then(res=>res.data)
    },
    gets:async(params={})=>{
        return await axios.get("/api/pinjam_mobils", {
            params:params
        })
        .then(res=>res.data)
    },
}