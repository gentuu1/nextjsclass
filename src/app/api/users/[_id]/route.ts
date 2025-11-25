import { dbConnect } from "@/app/utils/dbConnect";
import { userModel } from "@/models/user";
import { redirect } from "next/navigation";

import { NextRequest, NextResponse } from "next/server";

export const GET = async (req: NextRequest, ctx: RouteContext<'/api/users/[_id]'>) => {
    try {
        await dbConnect()
        const { _id } = await ctx.params

        const user = await userModel.findById(_id)

        if (!user) {
            return NextResponse.json({
                success: false,
                message: 'user not found'
            }, { status: 404 })
        }

        return NextResponse.json({
            success: true,
            user,
        })
    } catch (error) {

        return NextResponse.json({
            success: false,
            message: 'something went wrong'
        }, { status: 500 })

    }
}