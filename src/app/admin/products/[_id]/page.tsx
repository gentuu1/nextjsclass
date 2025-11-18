"use client"

import { use } from "react"

export const generatedMedata = async({ params }: { params: Promise<{ _id: string }>}) =>{
    const { _id } = await params 

}

const Page = ({params}:{params:Promise<{_id:string}>}) => {
    // [{ _id: "hello" }, {_id:'hello'}, {_id:''}]
    const { _id } = use(params) 
  return (
    <div>
        this is a single product ({_id}) page
        
    </div>
  )
}

export default Page
