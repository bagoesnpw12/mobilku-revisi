import { router } from "@inertiajs/react"
import { QueryClient } from "@tanstack/react-query"
import { URL_MASTER_DATA } from "./request"

export const queryClient=new QueryClient({
    defaultOptions:{
        queries:{
            retry:3,
            throwOnError:err=>{
                if(err.response.status==401){
                    router.visit(URL_MASTER_DATA)
                }
            }
        }
    }
})