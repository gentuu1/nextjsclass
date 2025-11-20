"use client"
import React, { ChangeEvent, useState } from 'react'
import { singIn } from '../utils/actions'
import { useRouter } from 'next/navigation'

const Page = () => {
    const [user, setuser] = useState({
        email:'',
        password:''
    })

    const route = useRouter()
    const handleInput =(e: ChangeEvent<HTMLInputElement>)=>{
            const name = e.target.name;
            const value = e.target.value;
    
            const updatedUser ={
                ...user,
                [name]:value
            }
    
            setuser(updatedUser)
        }

        const logUser = async()=>{
            console.log(user);
            let response = await singIn(user)
            if(!response.success){
                alert(response.message)
            }else{
                alert(response.message)
                route.push('/admin')
            }
            
        }
  return (
      <div className='flex justify-center items-center h-screen w-screen bg-neutral-100'>
          <div className='flex flex-col bg-white shadow-lg w-150 justify-center p-6 gap-5'>
              <h1 className='text-3xl font-bold capitalize' >signin page for nextjs</h1>
              <input
                  onChange={handleInput}
                  type="text"
                  name="email"
                  className="rounded p-2 border"
                  placeholder="email"
              />
              <input
                  onChange={handleInput}
                  type="text"
                  name="password"
                  className="rounded p-2 border"
                  placeholder="password"
              />

              <button
                  onClick={logUser}
                  className='bg-blue-700 hover:bg-blue-800 transition px-4 py-2.5 w-full rounded-lg text-white'
              >
                  Submit
              </button>
        </div>
    </div>
  )
}

export default Page
