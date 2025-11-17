"use server"

import { refresh, revalidatePath } from "next/cache"
import { dbConnect } from "./dbConnect"
import productModel from "@/models/model"
import { MongooseError } from "mongoose"


export const addProduct = async (form: {title:string, price:string}) => {
   try {
       await dbConnect()
       const isExisting = await productModel.findOne({title:form.title})

       if(isExisting){
         return {
            status :false,
            message : "A product with this title already exist"
         }
       }

       const postData = {
           title: form.title,
           price: form.price,
           status: true,
           message : ''
       }

       const post = await productModel.create(postData)

       // revalidatePath only works on server component/functions
       revalidatePath('admin/products')

       return postData
   } catch (error) {
        if(error instanceof MongooseError && (error as any).code == 11000){
            return {
                status: false,
                message: "A product with this title already exist"
            }
        }
        return {
            status : false,
            message : 'something went wrong'
        }
   }
}



// export const addProduct = async (form: FormData) => {

//     const title = form.get('title') as string
//     const price = form.get('price') as string

//     console.log({
//         title,
//         price: parseFloat(price)
//     })

// }