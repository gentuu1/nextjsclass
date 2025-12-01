"use client"

import Image from "next/image"
import { ChangeEvent, useState, useTransition } from "react"




const Page = () => {
    const [isPending, startTransition] = useTransition()
    const [erro, seterro] = useState('')
    const [prev, setprev] = useState('')
    const [user, setuser] = useState({
        fullname: '',
        email: '',
        password: '',
        photo: ''
    })

    const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
        const name = e.target.name;
        const value = e.target?.value;

        const updatedUser = {
            ...user,
            [name]: value
        }

        setuser(updatedUser)
        console.log(updatedUser);

    }

    const handlePhoto = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]

        if (!file) return;

        const reader = new FileReader()

        reader.onloadend = () => {
            const photoBase64 = reader.result as string
            setprev(photoBase64)

            const updateImage = {
                ...user,
                photo: photoBase64
            }

            setuser(updateImage)
            // setuser({...user,
            //     photo:photoBase64
            // })
        }

        reader.readAsDataURL(file)
    }

    //     const handleFilesChange = (e) => {
    //   const files = e.target.files;
    //   if (!files) return;

    //   const promises = Array.from(files).map(file => {
    //     return new Promise((resolve, reject) => {
    //       const reader = new FileReader();
    //       reader.readAsDataURL(file);
    //       reader.onload = () => resolve(reader.result);
    //       reader.onerror = error => reject(error);
    //     });
    //   });

    //   Promise.all(promises)
    //     .then(base64Images => {
    //       console.log("All images in Base64:", base64Images);
    //       // You can set state here
    //       // setImages(base64Images);
    //     })
    //     .catch(err => console.error("Error converting files to Base64:", err));
    // };

    const submitCreate = async () => {
        seterro('')
        startTransition(async () => {
            let res = await fetch('/api/users/createPractice', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(user)
            })

            const result = await res.json()

            if (!result.success) {
                seterro(result.message)
            } else {
                alert(result.message)
            }

        })
    }

    return (
        <div className="w-screen h-screen flex justify-center items-center bg-neutral-100">
            <div className="w-130 h-100  bg-white shadow-lg flex flex-col gap-5 p-10 rounded-lg">
                <h1 className="text-2xl font-bold text-center">Create profile using api end point</h1>
                <div className={`${erro ? 'block ' : 'hidden'} h-20 text-center bg-red-50 text-red-500`}>
                    <p className="">{erro}</p>
                </div>
                <input
                    onChange={handleInput}
                    className="h-10 border rounded-lg bg-neutral-50 p-2 focus:outline-1"
                    placeholder="john benson"
                    name="fullname"
                    type="text" />
                <input
                    onChange={handleInput}
                    className="h-10 border rounded-lg bg-neutral-50 p-2 focus:outline-1"
                    placeholder="johnbenson@example.com"
                    name="email"
                    type="text" />
                <input
                    onChange={handleInput}
                    className="h-10 border rounded-lg bg-neutral-50 p-2 focus:outline-1"
                    placeholder="password"
                    name="password"
                    type="password" />

                <input type="file" name="image1"
                    onChange={handlePhoto}
                    className="h-10 border rounded-lg bg-neutral-50 p-2 focus:outline-1"
                />
             

                {
                    prev && (
                        <Image
                            src={prev}
                            alt="prevphoto"
                            height={100}
                            width={100}
                        />
                    )
                }

                <button
                    onClick={() => submitCreate()}
                    className="bg-green-700 rounded-lg py-2 text-white"
                >{isPending ? 'creating..' : 'create'}</button>
            </div>
        </div>
    )
}

export default Page