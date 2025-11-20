import { jwtVerify, SignJWT } from "jose";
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

export const decrypt = async (token: string) => {
    try {
        const { payload } = await jwtVerify(token, encodedKey, { algorithms: ['HS256'] })
        //{payload:{_id:""}}
        return { ...payload, success: true }
    } catch (error) {
        return { success: false }
    }
}