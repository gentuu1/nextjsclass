import { userModel } from "@/models/user";
import { JWTPayload, jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import "server-only"

const encodedKey = new TextEncoder().encode(process.env.JWT_SECRET);

export const encrypt = (payload: { _id: string }) => {
    const token = new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime("2d")
        .sign(encodedKey)

    return token
}

interface Payload extends JWTPayload {
    _id?:string
}

export const decrypt = async (token: string) => {
    try {
        const { payload } = await jwtVerify(token, encodedKey, { algorithms: ['HS256'] })
        //{payload:{_id:""}}
        return {...(payload as Payload), success: true }
    } catch (error) {
        return { success: false }
    }
}


export const verifyUser = async ()=>{
    const {_id, success} = await auth()
    if(!success){
        return{
            success:false
        }
    }

    const user = await userModel.findById(_id)

    if(!user){
        return {
            success:false,
        }
    }

    return {
        success:true,
        user
    }
}

export const auth = async()=>{
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) {
        return {
            success: false
        }
    }

    const { _id, success } = await decrypt(token)

    if (!success) {
        return {
            success: false
        }
    }

    return{
        _id,
        success:true
    }
}