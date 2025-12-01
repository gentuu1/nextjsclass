import { dbConnect } from "@/app/utils/dbConnect";
import { practiceModel } from "@/models/practice";
import { NextRequest, NextResponse } from "next/server";
import * as bcrypt from 'bcrypt'
import cloudinary from "@/app/utils/cloudinary";

export const POST=async(req:NextRequest)=>{
   try {
       await dbConnect()
       const data = await req.json()

       const { fullname, email, password, photo } = data

       if (!fullname || !email || !password || !photo) {
           return NextResponse.json({
               success: false,
               message: 'All fields are mandatory.'
           })
       }

       let uploadedImage;

       uploadedImage =await cloudinary.uploader.upload(photo,{
               folder:'nextjsclass/users',
               transformation:[
                   {width:500, height:500, crop:'fill'}
               ]
           })

       if (password.length <= 7) {
           return NextResponse.json({
               success: false,
               message: 'pass word must be at least 8'
           })
       }

       const existUser = await practiceModel.findOne({email})

       if(existUser){
           return NextResponse.json({
               success: false,
               message: 'User already exist'
           })
       }

       const salt =await bcrypt.genSalt(10);
       const hashedPassword = await bcrypt.hash(password, salt)

      
       const create = await practiceModel.create({ fullname, email, password:hashedPassword,
        image:uploadedImage?.secure_url })

       return NextResponse.json({
           success: true,
           message: 'account successfully created'
       })
   } catch (error) {
       return NextResponse.json({
           success: false,
           message: 'something went wrong'
       })
   }
}