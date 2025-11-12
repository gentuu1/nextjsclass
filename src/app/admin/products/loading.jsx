import React from 'react'

const Loading = () => {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-6 h-full bg-gray-50 animate-pulse'>

      <div className='bg-gray-200 animate-pulse min-w-85 rounded-lg shadow-sm'></div>
      <div className='bg-gray-200 animate-pulse min-w-85 rounded-lg shadow-sm'></div>
      <div className='bg-gray-200 animate-pulse min-w-85 rounded-lg shadow-sm'></div>
      <div className='bg-gray-200 animate-pulse min-w-85 rounded-lg shadow-sm'></div>
      <div className='bg-gray-200 animate-pulse min-w-85 rounded-lg shadow-sm'></div>
      <div className='bg-gray-200 animate-pulse min-w-85 rounded-lg shadow-sm'></div>
    </div>
  )
}

export default Loading
