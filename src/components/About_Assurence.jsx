import React from 'react';
import Hero_Section from './shared/Hero_Section';

const About_Assurence = () => {
    const heroData={
        button1:'about assurancej',
        heading:'Aging with Dignity: Senior Care for a Life Enjoying',
        paragraph1:'At the heart of everything we do is a passion for care, compassion, and making a difference—one home, one family, one life at a time.At the heart of everything we do is a passion for care, compassion, and making a difference—one home, one family, one life at a time.',
        paragraph2:'Judith C. Nwokorie - Founder of AssuranceJ Homecare Service Inc.',
        button2:'About More Us'
    }
    return (
       <>
       <Hero_Section data={heroData}/>
       </>
    );
};

export default About_Assurence;