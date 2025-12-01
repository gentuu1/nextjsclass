"use server"

import { refresh, revalidatePath } from "next/cache"
import { dbConnect } from "./dbConnect"
import productModel from "@/models/model"
import { MongooseError } from "mongoose"
import * as bcrypt from "bcrypt"
import { userModel } from "@/models/user"
import { cookies } from "next/headers"
import { encrypt } from "./session"
import { redirect } from "next/navigation"
import cloudinary from "./cloudinary"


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


export const signUp = async (userData: {
    email: string
    password: string
    firstname: string
    lastname: string
})=>{
    try {
        const salt = await bcrypt.genSalt(10)
        const hash = await bcrypt.hash(userData.password, salt)
        userData.password = hash

        await dbConnect()
        const existUser = await userModel.findOne({email:userData.email})
        if(existUser){
            return {
                message:'user exist',
                success:false
            }
        }

        const result = await userModel.create(userData)

        if(!result){
            return{
                success:false,
                message :'i no know wetin happen o'
            }
        }

        return {
            success: true,
            message: 'E don save'
        }


    } catch (error) {
        return {
            success: false,
            message: 'something went wrong'
        }
    }
}

export const singIn = async(LogData:{email:string, password:string})=>{
   try {

       await dbConnect()
       const user = await userModel.findOne({ email: LogData.email }).select('+password')
        console.log(user);
        
       if (!user) {
           return {
               success: false,
               message: 'invalid credentials'
           }
       }
       const isUser = await bcrypt.compare(LogData.password, user.password)


       if (!isUser) {
           return {
               success: false,
               message: 'invalid credentials'
           }
       }

       const cookieStore = await cookies();
       const token = await encrypt({_id:user._id.toString()})
       cookieStore.set('token', token, {
        httpOnly:true,
        secure:true,
        sameSite:'lax',
        path:'/',
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
       })
       
       return {
           success: true,
           message: 'user successfully logged in'
       }
   } catch (error) {
    return{
        success: false,
        message: ' something went wrong'
    }
   }
}

export const logout = async () =>{
    try {
        const cookieStore = await cookies()
        cookieStore.delete('token')
        redirect("/signin")

    } catch (error) {

        redirect("/signin")
    }
}

// export const addPhoto =async(photo:string)=>{
//     await dbConnect()

//     let uploadedImage;

//     if(!photo){
//         return {
//             success:false,
//             message:'input image'
//         }
//     }

//     uploadedImage =await cloudinary.uploader.upload(photo,{
//         folder:'nextjsclass/users',
//         transformation:[
//             {width:500, height:500, crop:'fill'}
//         ]
//     })

//     const result = await 
// }


// export const addProduct = async (form: FormData) => {

//     const title = form.get('title') as string
//     const price = form.get('price') as string

//     console.log({
//         title,
//         price: parseFloat(price)
//     })

// }