import React from 'react'
import Button from '../components/Button'

const page = () => {
  return (
    <div >
      <h3 className='text-2xl sm:text-4xl lg:text-5xl text-center font-bold'> flex Layout here</h3>
      <div className='flex flex-wrap flex-col md:flex-row justify-evenly mt-10 lg:mt-20 gap-4 sm:gap-10 lg:gap-20 items-center'>
        <div className=' min-w-40  size-40 bg-slate-100'></div>
        <div className=' min-w-40 size-40 bg-slate-200'></div>
        <div className=' min-w-40 size-40 bg-slate-300'></div>
        <div className=' min-w-40  size-40 bg-slate-100'></div>
        <div className=' min-w-40 size-40 bg-slate-200'></div>
        <div className=' min-w-40 size-40 bg-slate-300'></div>
        <div className=' min-w-40  size-40 bg-slate-100'></div>
        <div className=' min-w-40 h-46 bg-slate-200'></div>
        <div className=' min-w-40 size-40 bg-slate-300'></div>
        <div className=' min-w-40  size-40 bg-slate-100'></div>
        <div className=' min-w-40 size-40 bg-slate-200'></div>
        <div className=' min-w-40 size-40 bg-slate-300'></div>
      </div>

      <div>
        <h1 className='text-blue-400 text-center text-3xl mt-5 mb-5'>Grid layout</h1>

        <div className='grid grid-cols-6 gap-4'>
          <div className='border h-40'></div>
          <div className='border h-40'></div>
          <div className='border h-40 col-span-2'></div>
          <div className='border h-40'></div>
          <div className='border h-40 col-span-4 col-start-2'></div>
        </div>

      <div className='mt-5'>
        <input type="text" className='px-4 py-2 rounded-lg border border-gray-300 focus:border-gray-800 transition-all outline-none placeholder:text-blue-200' placeholder='username' />
      </div>
        <Button text={'click me'}/>

        
      </div>

    </div>
  )
}

export default page
