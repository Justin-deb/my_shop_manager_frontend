import React from 'react'

const page = () => {
  return (
    <div className='px-15 py-10 flex-1 min-w-0'>
      <h2 className='text-6xl font-medium'>My Devices</h2>
      <div className='flex flex-col gap-10 mt-10'>
        <div className=''>
          <p className='text-4xl'>Recent updates</p>
          <div className='bg-gray-500/10 h-75 w-full mt-5 rounded-xl'>
            <label className='flex h-full justify-center items-center'><p className='text-black font-medium text-xl'>No recent updates</p></label>
          </div>
        </div>
        <div className=''>
          <p className='text-4xl'>Pending repairs</p>
            
          <div className='bg-gray-500/10 h-75 w-full mt-5 rounded-xl'>
            <label className='flex h-full justify-center items-center'><p className='text-black font-medium text-xl'>No pending repairs</p></label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default page