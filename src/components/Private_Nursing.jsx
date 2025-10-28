import React from 'react';

const Private_Nursing = () => {
    return (
        <div className='my-8 bg-secondary text-white'>
            <div className='lg:w-1/2 mx-auto pt-8 lg:pt-24 pb-12'>
                <h1 className="text-2xl lg:text-4xl font-bold text-center uppercase mx-5">Easy Step to Get Private Nursing</h1>
                <p className="text-center">Compassionate care starts here. Book your free consultation today! Expert caregivers, personalized plans—quality care in just 3 easy steps.</p>
            </div>
            <div className='flex gap-x-8 px-4 pb-4 lg:px-12'>
                <img src="/images/nursing.png" alt="" className='w-3/4 hidden lg:block'/>
                <div className='border-2 lg:m-8 p-8 space-y-4'>
                    <h2 className="text-lg font-bold">SET AN APPOINTMENT</h2>
                    <p className="">Before we can present you with a care plan, allow us to better understand your situation and needs first.</p>

                    <h2 className="text-lg font-bold pt-8">SEND YOUR REFERRALS</h2>
                    <p className="">With your help, we want to help out as many people as we can. Refer family, friends, and other people you know who can benefit from our service</p>

                    <h2 className="text-lg font-bold pt-8">CLIENT SURVEY</h2>
                    <p className="">How would you rate the services that you have received? Let us know by answering our short survey.</p>
                    <button className='w-full bg-primary text-2xl py-4 font-bold hover:bg-white hover:text-primary border hover:border-primary'>Click Here</button>
                </div>
            </div>
        </div>
    );
};

export default Private_Nursing;