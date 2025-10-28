import Link from 'next/link';
import React from 'react';

const Why_Choose_Us = () => {
    const chooseList=[
        {id:'1',number:'1',title:'Meeting Your Physical Needs',desc:'At AssuranceJ Homecare Services, meeting our clients’ physical needs is at the core of our mission t...'},
        {id:'2',number:'2',title:'Meeting Your Physical Needs',desc:'At AssuranceJ Homecare Services, we empower our clients to enjoy independent living while receiving ...'},
        {id:'3',number:'3',title:'Enjoy Independent Living',desc:'At AssuranceJ Homecare Services, we empower our clients to enjoy independent living while receiving ...'},
    ]
    return (
        <div className='flex flex-col lg:flex-row gap-x-16 mt-24'>
            <div className="flex-1"><img src="/images/why.png" alt=""/></div>
            <div className="flex-1">
                <div className=" space-y-4 w-2/3 my-4 lg:my-0">
                    <button className='p-2 bg-secondary text-white rounded-sm uppercase text-xs font-bold'>why choose assurancej</button>
                    <h1 className="text-4xl font-bold uppercase">Best Caregiver Services</h1>
                    <p className="">At AssuranceJ Homecare Service Inc., we go beyond basic caregiving—we provide peace of mind through unmatched professionalism and heartfelt compassion.</p>
                </div>
                <div className="mt-8">
                    {
                        chooseList.map(data=><div key={data.id} className="flex space-x-4 p-8 hover:bg-slate-200">
                        <div className=" text-white bg-primary rounded-full px-4 py-3 text-center h-[10%] lg:w-[10%] text-3xl font-bold">{data.number}</div>
                        <div className="space-y-4 text-center lg:text-left">
                            <h1 className="text-sm lg:text-2xl font-bold">{data.title}</h1>
                            <p className="">{data.desc}</p>
                            <Link href={'#'} className='underline text-primary'>Show More</Link>
                        </div>
                    </div>)
                    }
                </div>
            </div>
        </div>
    );
};

export default Why_Choose_Us;