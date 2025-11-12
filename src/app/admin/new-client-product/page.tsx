'use client'

import Button from "@/app/components/Button"
import { addProduct } from "@/app/utils/actions"
// import { revalidatePath } from "next/cache"
import { useRouter } from "next/navigation"
import { useActionState, useRef, useTransition } from "react"

const Page = () => {

    const titleRef = useRef<HTMLInputElement>(null)
    const priceRef = useRef<HTMLInputElement>(null)

    const router = useRouter()
    // const [state, action, pending] = useActionState(addProduct, false)

    const [isPending, startTransition] = useTransition();
    

    const uploadProduct = async()=>{
        const title = titleRef.current?.value 
        const price = priceRef.current?.value

        if (title && price){

            startTransition(async()=>{
                await addProduct({title, price})
                router.push('/admin/products')
            })
        }

    }

    return (
        <div className="h-screen w-full flex items-center justify-center bg-gray-100">
            <div
                // action={addProduct}
                className=" rounded-xl p-3 w-full max-w-xl bg-white shadow flex flex-col gap-4">
                <h3 className="text-lg font-medium">New client Product Page</h3>
                <input
                    ref={titleRef}
                    type="text"
                    name="title"
                    className="rounded p-2 border"
                    placeholder="title"
                />
                <input
                    ref={priceRef}
                    type="text"
                    name="price"
                    className="rounded p-2 border"
                    placeholder="price"
                />

                {/* if you didn't want to use form action, you can use button formAction */}

                {/* <button className="border" formAction={addProduct} >create</button> */}

                <button className="border" onClick={uploadProduct} >{isPending? "Creating Post" : "Create"}</button>


                {/* <Button text="submit" /> */}
            </div>
        </div>
    )
}

export default Page
