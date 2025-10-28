import React from 'react';
import { MdEmail } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import { MdAccessTimeFilled } from "react-icons/md";
import { TiSocialLinkedinCircular } from "react-icons/ti";
import { TiSocialFacebook } from "react-icons/ti";
import { AiFillInstagram } from "react-icons/ai";

const TopBar = () => {
    return (
        <nav className='flex justify-between items-center bg-secondary text-white'>
            <div>
                <ul className="flex justify-around gap-x-4 px-4 py-8">
                    <li className="flex items-center text-xl gap-x-2"><MdEmail className='text-2xl text-primary'/> <span className="">info@assurancejhomecare.com</span></li>
                    <li className="flex items-center text-xl gap-x-2"><IoCall className='text-2xl text-primary' /><span className="">+713-988-2618</span> </li>
                    <li className="flex items-center text-xl gap-x-2"><MdAccessTimeFilled className='text-2xl text-primary' /><span className="">+713-988-2618</span> </li>
                </ul>
            </div>
            <div>
                <ul className="flex justify-around gap-x-4 px-4">
                    <li className="flex items-center text-xl gap-x-2 p-2 bg-white border-2"><TiSocialLinkedinCircular className='text-primary text-4xl ' /></li>
                    <li className="flex items-center text-xl gap-x-2 p-2 bg-white border-2"><TiSocialFacebook className='text-primary text-4xl ' /></li>
                    <li className="flex items-center text-xl gap-x-2 p-2 bg-white border-2"><AiFillInstagram className='text-primary text-4xl ' /></li>
                </ul>
            </div>
        </nav>
    );
};

export default TopBar;