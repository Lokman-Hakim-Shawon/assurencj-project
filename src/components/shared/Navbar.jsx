"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
    const pathname=usePathname()
    const [ismenu,setIsMenu]=useState(false)
    const navlink=[
        {link:'/',name:'Home'},
        {link:'/aboutUs',name:'About Us'},
        {link:'/service',name:'Sevices'},
        {link:'/outReach',name:'Outreach'},
        {link:'/career',name:'Career'},
        {link:'/contact',name:'Contact'},
    ]
    const menu=()=>setIsMenu(!ismenu)
        
    return (
        <nav className={`flex justify-between items-center bg-white px-4 border-2 `}>
            {/* logo section */}
            <div className={`relative lg:hidden`}>
                <span onClick={menu} className="text-2xl cursor-pointer"><GiHamburgerMenu /></span>
                <div onClick={menu} className={`min-h-[100vh] z-20  w-[100vw] top-0 left-0 fixed bg-black transition-opacity duration-500 ${
      ismenu ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
                <div className={` transform transition-transform duration-500  ${ismenu?'translate-x-0':'-translate-x-full '} `}>
                    <div className=" min-h-[100vh] w-[80vw] bg-white text-black px-4 space-y-4 ">
                        <div className="flex items-center justify-between h-full border-b border-black w-[70vw] py-4 px-4 font-bold">
                            <p className="">Menu</p>
                            <p onClick={menu} className="text-2xl"><RxCross2 /></p>
                        </div>
                        <ul className=" px-4 space-y-8 pt-9 text-xl">
                        <li className="">Home</li>
                        <li className="">Services</li>
                        <li className="">Outreach</li>
                        <li className="">Career</li>
                        <li className="">Contact</li>
                        </ul>
                    </div>
                </div>
                </div>
            </div>
            <div className="flex items-center">
            <img src="/images/favicon.png" alt="" className='w-32'/>
            <img src="/images/logo.png" alt="" className='w-24  h-12'/>
            </div>
            {/* nav link section */}
            <div className=" w-full flex-1 hidden lg:block">
            <ul  className=" flex justify-around space-x-4 text-xl font-semibold ">
                {
                    navlink.map((data,inx)=>
                    <li key={inx} className={`${pathname===data.link ? 'text-primary':'text-black'}`}><Link href={data.link}>{data.name}</Link></li>
                )
                }
                </ul>
            </div>

            {/* button section */}
            <div className="space-x-4 hidden lg:block">
                <button className="inline-flex items-center justify-center px-8 py-4 font-sans text-xl font-bold tracking-wide bg-white text-primary border border-primary rounded-sm h-[60px] hover:bg-primary hover:text-white">
                713-988-2618
                </button>

                <button className="inline-flex items-center justify-center px-8 py-4 font-sans text-xl font-bold tracking-wide text-white bg-primary rounded-sm h-[60px] hover:bg-white hover:text-primary hover:border hover:border-primary">
                    Free inquiry
                </button>
            </div>
        </nav>
    );
};

export default Navbar;