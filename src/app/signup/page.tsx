"use client"
import React, { ChangeEvent, useState } from 'react'
import { signUp } from '../utils/actions'


const Page = () => {
    const [user, setuser] = useState({
        firstname :'',
        lastname : '',
        password:'',
        email:''
    })

    const handleSignup = async () => {
        console.log(user);
        
        const response = await signUp(user)

        if(!response.success){
            alert(response.message)
        }else{
            alert(response.message)
        }
    }

    const handleInput =(e: ChangeEvent<HTMLInputElement>)=>{
        const name = e.target.name;
        const value = e.target.value;

        const updatedUser ={
            ...user,
            [name]:value
        }

        setuser(updatedUser)
    }

    return (
        <div className='flex justify-center items-center h-screen w-screen bg-neutral-100'>
            <div className='flex flex-col bg-white shadow-lg w-150 justify-center p-6 gap-5'>
                <h3 className="text-3xl font-bold capitalize">Sign up page for next js</h3>
                <input
                    onChange={handleInput}
                    type="text"
                    name="firstname"
                    className="rounded p-2 border"
                    placeholder="firstname"
                />
                <input
                    onChange={handleInput}
                    type="text"
                    name="lastname"
                    className="rounded p-2 border"
                    placeholder="lastname"
                />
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
                    onClick={handleSignup}
                    className='bg-blue-700 hover:bg-blue-800 transition px-4 py-2.5 w-full rounded-lg text-white'
                >
                    Submit
                </button>
            </div>
        </div>
    )
}

export default Page
