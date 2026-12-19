import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <>
      <h2 className='text-6xl font-medium'>Shops</h2>
      <div className='flex flex-col gap-10 mt-10'>
        <div className=''>
          <p className='text-4xl'>Recent updates</p>
          <div className='bg-gray-500/10 h-75 w-full mt-5 rounded-xl'>
            <label className='flex h-full justify-center items-center'><p className='text-black font-medium text-xl'>No recent updates</p></label>
          </div>
        </div>
        <div className=''>
          <div className='flex justify-between'>
            <p className='text-4xl'>Manage shops</p>
            <label className='flex h-full justify-center items-center'><Link href={'/home/shop/create'} className='bg-[#1E78D6] px-5 py-3 rounded-xl text-white'>Create Shop</Link></label>
          </div>
          <div className='bg-gray-500/10 h-75 w-full mt-5 rounded-xl'>
            <label className='flex h-full justify-center items-center'><Link href={'/home/shop/create'} className='bg-[#1E78D6] px-5 py-3 rounded-xl text-white'>Create Shop</Link></label>
          </div>
        </div>
      </div>
    </>
  )
}

export default page