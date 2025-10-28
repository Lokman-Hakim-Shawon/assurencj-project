import React from 'react';

const Payors_section = () => {
    const payorList=[
        {id:'1',number:'1',title:'United Healthcare'},
        {id:'2',number:'2',title:'Wellpoint'},
        {id:'3',number:'3',title:'Molina'},
        {id:'4',number:'4',title:'VA (Veteran’s Affairs) Health Plan'},
        {id:'5',number:'5',title:'Private Pay'},
        {id:'6',number:'6',title:'Community Health Choice'},
        {id:'7',number:'7',title:'Traditional Medicaid'},
        {id:'8',number:'8',title:'Texas Children’s Health Plan'},
        {id:'9',number:'9',title:'Superior Health Plan'},
        {id:'10',number:'10',title:'Aetna Better Health'},
    ]
    return (
        <div className='flex flex-col lg:flex-row gap-x-16 mt-24'>
            <div className="flex-1"><img src="/images/why.png" alt=""/></div>
            <div className="flex-1">
                <div className=" space-y-4 w-2/3 my-4 lg:my-0">
                    <button className='p-2 bg-secondary text-white rounded-sm uppercase text-xs font-bold'>insurance payors</button>
                    <h1 className="text-4xl font-bold uppercase">Insurance payors we accept</h1>
                    <p className="">At AssuranceJ Homecare Services, Inc. we accept Private Payment and Medicaid. We also accept insurances such as</p>
                </div>
                <div className="mt-8 grid grid-cols-1 lg:grid-cols-2">
                    {
                        payorList.map(data=><div key={data.id} className="flex justify-start items-center hover:bg-slate-200 gap-x-4 mt-2 lg:mt-8">
                        <div className=" text-white bg-primary rounded-full text-center text-lg font-bold min-h-[25px] min-w-[25px] lg:min-h-[50px] lg:min-w-[50px] flex items-center justify-center">{data.number}</div>
                        <div className=" lg:text-lefth-full">
                            <h1 className="text-sm lg:text-lg font-bold">{data.title}</h1>
                        </div>
                    </div>)
                    }
                </div>
            </div>
        </div>
    );
};

export default Payors_section;