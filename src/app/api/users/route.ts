import { dbConnect } from "@/app/utils/dbConnect";
import { userModel } from "@/models/user";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (req:NextRequest, res:NextResponse)=>{
    await dbConnect()
    const users = await userModel.find()
    // const users = [
    //     {firstname:'Felix', lastname:'Adegboyega', age:16},
    //     {firstname:'Cynthia', lastname:'Omisore', age:25},
    //     {firstname:'Quadri', lastname:'Adejumobi', age:32},
    //     {firstname:'Gentuu', lastname:'Azeez', age:20}
    // ]

    return NextResponse.json({success:true, users})
}