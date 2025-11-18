import ProductListCL from "@/app/components/ProductListCL"
import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Dashboard",
    description:'Short a description about the admin dashboard',
    openGraph:{
        images: {
            url:''
        }
    }
}

const Page =()=> {
    return <div><ProductListCL/></div>
}

export default Page