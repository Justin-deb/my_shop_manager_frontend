import Link from 'next/link'
import React from 'react'
import { IoLogoGithub } from 'react-icons/io'

const Footer = () => {
  return (
    <div className='flex items-center justify-around bg-[#BEC6E0] h-60 border-t-2'>
        <div>© My Shop Manager</div>
        <div>Terms and Conditions</div>
        <Link href={'https://github.com/Justin-deb/my_shop_manager_frontend'} target='_blank'>
            <IoLogoGithub className='text-5xl '/>
        </Link>
    </div>
  )
}

export default Footer