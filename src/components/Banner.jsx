import React from 'react';

const Banner = () => {
    return (
        <div className=' text-white lg:h-[100vh] w-full  flex justify-center  bg-opacity-60 bg-cover bg-center' style={{backgroundImage:"url('/images/mainBanner.png')"}}>
            <div className=" h-full w-fullflex justify-center">
                <div className='space-y-4 lg:px-4 py-12 lg:py-32 text-center lg:w-2/3'>
                <span className=' py-2 px-1 lg:p-2 bg-primary rounded-lg lg:text-lg'>Welcome to AssuranceJ Homecare Services, Inc.</span>
                <h1 className="text-3xl lg:text-6xl font-bold">Transforming Lives with Professional Home Care</h1>
                <p className=" lg:w-2/3 hidden lg:block">From assistance with daily activities to specialized medical support, we are committed to enhancing quality of life while ensuring safety and well-being. With kindness, expertise, and reliability, we help families stay connected while giving loved ones the care they deserve.</p>
                </div>
            </div>
        </div>
    );
};

export default Banner;