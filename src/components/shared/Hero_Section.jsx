import React from 'react';

const Hero_Section = ({data}) => {
    return (
        <div className='lg:flex pt-12 lg:pt-44 justify-between w-full px-4 lg:px-12 lg:space-x-12'>
        <div className='flex-1 space-y-8 py-4 lg:py-0'>
           <button className='bg-secondary text-white p-2 rounded-lg uppercase text-sm font-bold'>{data.button1}</button>
           <h1 className="text-4xl font-bold uppercase">{data.heading}</h1>
           <div className='py-4 space-y-20 border-l border-primary pl-4'>
           <p className="">{data.paragraph1}</p>
           <p className="">{data.paragraph2}</p>
           </div>
           <button className='bg-primary text-white py-4 px-6 rounded-lg text-xl hover:bg-white hover:text-primary border hover:border-primary'>{data.button2}</button>
        </div>
        <div className='flex-1 grid grid-cols-2 w-full gap-4'>
            <div className="overflow-hidden"><img src="/images/about-1.png" alt="" className=' h-full w-full object-cover transform hover:scale-110 transition-transform duration-300'/></div>
            <div className="overflow-hidden"><img src="/images/about-3.png" alt="" className='w-full h-full object-cover transform transition-transform duration-300 hover:scale-110'/></div>
            <div className=" col-span-2  max-w-full overflow-hidden"><img src="/images/about-2j.png" alt="" className='w-full object-cover transform transition-transform hover:scale-110 duration-300'/></div>
        </div>
    </div>
    );
};

export default Hero_Section;