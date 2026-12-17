import React from 'react'

const page = () => {
  return (
    <div className='px-15 py-10 flex-1 min-w-0'>
      <h2 className='text-6xl font-medium'>Welcome back!</h2>
      
      <div className='flex flex-col'>
        
        <div>
          <h3 className='mt-10 text-4xl'>My Shops</h3>
        
          <div className='bg-gray-500/10 h-75 w-full mt-5 rounded-xl'>
            <label className='flex h-full justify-center items-center'><p className='bg-[#1E78D6] px-5 py-3 rounded-xl text-white'>Create Shop</p></label>
          </div>
        </div>
        
        <div>
          <h3 className='mt-10 text-4xl'>My Devices</h3>
        
          <div className='bg-gray-500/10 h-75 w-full mt-5 rounded-xl'>
            <label className='flex h-full justify-center items-center'><p className='text-black font-medium text-xl'>No repairing devices</p></label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default page