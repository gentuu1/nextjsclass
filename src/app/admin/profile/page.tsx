import { logout } from '@/app/utils/actions'
import { verifyUser } from '@/app/utils/session'
import { redirect } from 'next/navigation'

import React from 'react'

const Page = async() => {
const {user,success} = await verifyUser()
if (!success){
    redirect('/signin')
}
  return (
    <div>
        {user.email}

        <form action={logout}>
          <button type='submit'
          className='py-2 px-4 bg-green-800 text-white rounded-lg'
          >Logout</button>
        </form>
    </div>
  )
}

export default Page
