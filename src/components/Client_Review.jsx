import React from 'react';
import { MdPhoneInTalk } from "react-icons/md";

const Client_Review = () => {
    return (
        <div className='grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-0 lg:gap-x-4 mx-4'>
            <img src="/images/about-1.png" alt="" className='h-full'/>
            <img src="/images/about-3.png" alt="" className='h-full'/>
            <div className='col-span-2 lg:col-span-3 bg-secondary text-white py-12'>
                <h1 className="text-white font-bold uppercase text-2xl text-center py-4 lg:py-12">AssuranceJ Homecare Services, Inc.</h1>
                <div className='px-12 flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-0 lg:gap-x-8 text-black '>
                    <div className="w-[300px] lg:w-[200px] border-2 rounded-lg py-12 text-center bg-white">
                        <p className="">11602 Burdine St Ste B Houston, TX 77035</p>
                    </div>

                    <div className="w-[300px] lg:w-[200px] border-2 rounded-lg py-12 text-center bg-white flex flex-col items-center">
                    <MdPhoneInTalk className='text-4xl border-2 rounded-full p-2 bg-secondary text-white'/>
                        <p className="">713-988-2618</p>
                    </div>

                    <div className="w-[300px] lg:w-[200px] border-2 rounded-lg py-12 text-center bg-white">
                        <p className="">info@assurancejhom ecare.com</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Client_Review;