
import React from 'react';
import Hero from '../components/Hero';
import Industries from '../components/Industries';
import Partnerships from '../components/Partnerships';
import TechnicalService from '../components/TechnicalService';
import WhyTectron from '../components/WhyTectron';

import HowWeWork from '../components/HowWeWork';

import Clients from '../components/Clients';
import NewsTestimonials from '../components/NewsTestimonials';
import Contact from '../components/Contact';
import StatsSection from '../components/StatsSection';

const Home = () => {
    return (
        <>
            <Hero />
            <Industries />
            <StatsSection />
            <Partnerships />
            <TechnicalService />
            <WhyTectron />

            {/* <HowWeWork /> */}

            {/* <Clients /> */}
            {/* <NewsTestimonials /> */}
            <Contact />
        </>
    );
};

export default Home;
