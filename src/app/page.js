// "use client"

import About_Assurence from "@/components/About_Assurence";
import Banner from "@/components/Banner";
import Client_Review from "@/components/Client_Review";
import HeroCard from "@/components/HeroCard";
import Our_Mission from "@/components/Our_Mission";
import Our_Service from "@/components/Our_Service";
import Payors_section from "@/components/Payors_section";
import Private_Nursing from "@/components/Private_Nursing";
import Why_Choose_Us from "@/components/Why_Choose_Us";

 export const metadata={
  title:"Assurencej-Home care service lnc. ",
  description:"assurancejhomnecare.com",
  icons:{
    icon:'/favicon.png'
  }
}

export default function Home() {
  return (
    <main className="">
      <Banner/>
      <div className="mx-4 lg:mx-0">
      <HeroCard/>
      <About_Assurence/>
      <Our_Service/>
      <Why_Choose_Us/>
      <Our_Mission/>
      <Payors_section/>
      <Private_Nursing/>
      <Client_Review/>
      </div>
    </main>
  );
}
