"use server"

import { refresh, revalidatePath } from "next/cache"
import { dbConnect } from "./dbConnect"
import productModel from "@/models/model"


export const addProduct = async (form: {title:string, price:string}) => {
   await dbConnect()

    const postData = {
        title: form.title,
        price: form.price
    }
    
    const post = await productModel.create(postData)

// revalidatePath only works on server component/functions
    revalidatePath('admin/products')

    return postData
}



// export const addProduct = async (form: FormData) => {

//     const title = form.get('title') as string
//     const price = form.get('price') as string

//     console.log({
//         title,
//         price: parseFloat(price)
//     })

// }