import React from 'react';

const HeroCard = () => {
    return (
        <div className='flex flex-col lg:flex-row items-center justify-center lg:gap-x-8 space-y-4 lg:absolute lg:-mt-24 lg:mx-auto w-full mt-12'>
            <div className=" h-[200px] lg:w-[300px] w-full bg-primary flex flex-col justify-center items-center text-white font-bold text-center space-y-4 rounded-xl shadow-xl">
                <h1 className="text-4xl">500+</h1>
                <p className="text-xl">Happy Client</p>
            </div>
            <div className=" h-[200px] lg:w-[300px] w-full  bg-white flex flex-col justify-center items-center text-black font-bold text-center space-y-4 rounded-xl shadow-xl">
                <h1 className="text-4xl">27+</h1>
                <p className="text-xl">Years Experience</p>
            </div>
            <div className=" h-[200px] lg:w-[300px] w-full bg-primary flex flex-col justify-center items-center text-white font-bold text-center space-y-4 rounded-xl shadow-xl">
                <h1 className="text-4xl">300+</h1>
                <p className="text-xl">Professional Members</p>
            </div>
        </div>
    );
};

export default HeroCard;