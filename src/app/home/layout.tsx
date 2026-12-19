import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/home/Navbar'
import Sidebar from '@/components/Sidebar'
import React from 'react'

const layout = ({ children }: LayoutProps<"/">) => {
  return (
    <>
        <Navbar/>
        <div className='flex min-h-[calc(100dvh-5rem)]'>
          <Sidebar/>
          <div className='px-15 py-10 flex-1 min-w-0'>
            {children}
          </div>
        </div>
    </>
  )
}

export default layout