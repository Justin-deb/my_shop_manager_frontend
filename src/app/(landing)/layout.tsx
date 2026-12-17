import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/landing/Navbar'
import React from 'react'

const layout = ({ children }: LayoutProps<"/">) => {
  return (
    <>
        <Navbar/>
        {children}
        <Footer/>
    </>
  )
}

export default layout