import React from 'react';

const Our_Service = () => {
    const serviceData=[
        {id:'1',image:'/images/service-1.png',name:'Skilled Nursing'},
        {id:'2',image:'/images/service-3.png',name:'Skilled Nursing'},
        {id:'3',image:'/images/service-4.png',name:'Skilled Nursing'},
        {id:'4',image:'/images/therapy.png',name:'Skilled Nursing'},
        {id:'5',image:'/images/DeafBlind.jpg',name:'Skilled Nursing'},
        {id:'6',image:'/images/service-1.png',name:'Skilled Nursing'},
    ]
    return (
        <div >
            <div className='text-center  mx-auto my-12'>
                <button className='bg-secondary text-white p-2 rounded-sm '>Our Service</button>
                <h1 className=" w-2/3 mx-auto text-4xl font-bold uppercase">Deserves Our Best Services</h1>
                <p className="">At AssuranceJ Homecare Services Inc., we provide compassionate, professional care tailored to your loved one’s unique needs. Our comprehensive services are designed to promote independence, comfort, and well-being—all in the familiar surroundings of home.</p>
            </div>
            <div className='flex flex-col lg:flex-row h-full bg-secondary'>
                <div className="max-h-full"><img src="/images/service.png" alt="" className='min-h-full'/></div>

                <div className=" grid grid-cols-1 lg:grid-cols-3 h-[100%] w-full p-8 gap-4 border-2 border-black ">
                  {
                    serviceData.map((data)=>  <div
                    key={data.id}
                    className="overflow-hidden h-[250px] w-full" // container with overflow hidden
                  >
                    <div
                      className="bg-no-repeat bg-primanry bg-cover flex items-end text-center text-white font-bold h-full w-full transform transition-transform duration-300 hover:scale-110"
                      style={{ backgroundImage: `url(${data.image})` }}
                    >
                      <p className="bg-black bg-opacity-40 w-full py-8 text-lg hover:bg-primary hover:bg-opacity-60">
                        {data.name}
                      </p>
                    </div>
                  </div>)
                  }
                </div>
            </div>
            </div>
    );
};

export default Our_Service;