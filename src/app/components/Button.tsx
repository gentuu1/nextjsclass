"use client"
import React from 'react'

const Button = ({text} : {text:string}) => {
  return (
    <div>
        {/* <h1>Hover layout</h1> */}
      <button className='rounded-lg m-20 cursor-pointer hover:bg-teal-900 duration-500 transition-all px-4 py-2 hover:py-4 text-white bg-teal-700 font-medium hover:translate-y-2 sm:text-black'>{text}</button>
    </div>
  )
}

export default Button
