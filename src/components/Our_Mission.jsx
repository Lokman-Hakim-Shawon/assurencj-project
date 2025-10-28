import React from 'react';
import Hero_Section from './shared/Hero_Section';

const Our_Mission = () => {
    const heroData={
        button1:'our mission',
        heading:'OUR MISSION STATEMENT',
        paragraph1:'At AssuranceJ, our mission is to assure every client and their families that their care is at the forefront of our minds by working hand in hand with them to achieve the most optimal standard of assistance possible through the various services we offer.',
        button2:'About More Us'
    }
    return (
        <div>
            <Hero_Section data={heroData}/>
        </div>
    );
};

export default Our_Mission;