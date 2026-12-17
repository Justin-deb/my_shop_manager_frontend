'use client'
import Link from 'next/link';
import React, { useState } from 'react'
import { IoHome,IoCart,IoPhonePortrait } from "react-icons/io5";

const Sidebar = () => {
    const items = [
        {
            name:"Home",
            icon:IoHome,
            link:"/home"
        },
        {
            name:"My Shop",
            icon:IoCart,
            link:"/home/shop"
        },
        {
            name:"My Devices",
            icon:IoPhonePortrait,
            link:"/home/devices"
        }
    ];
    const [activeItem,setActiveItem] = useState("/home");
  return (
    <nav className='w-56 bg-gray-800 shrink-0'>
        {items.map((item) =>{
            const Icon = item.icon;
            const isActive = activeItem === item.link;

            return(
                <Link 
                    key={item.name}
                    href={item.link}
                    onClick={() =>{
                        setActiveItem(item.link);}}
                    className={`flex w-full items-center gap-4 rounded-lg p-3 
                            ${isActive ? 'bg-blue-950 text-white':'text-gray-400 hover:bg-gray-800 hover:text-white' }`}>
                    <Icon size={22}/>
                    <span className='text-sm'>{item.name}</span>

                </Link>
            )
        })}
    </nav>
  )
}

export default Sidebar