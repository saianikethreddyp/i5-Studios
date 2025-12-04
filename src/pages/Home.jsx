import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import BookingForm from '../components/BookingForm';
import Footer from '../components/Footer';

import Process from '../components/Process';
import Stats from '../components/Stats';

const Home = () => {
    return (
        <>
            <Helmet>
                <title>i5 Photography | Premium Wedding & Event Photography</title>
                <meta name="description" content="Capture your special moments with i5 Photography. Specializing in cinematic pre-wedding shoots, weddings, portraits, and events. Book your session today." />
                <meta name="keywords" content="i5 photography, wedding photography, pre-wedding shoot, portrait, event photography, premium studio" />
            </Helmet>

            <div className="flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-grow">
                    <Hero />
                    <Services />
                    <Stats />
                    <Process />
                    <Gallery />
                    <Testimonials />
                    <BookingForm />
                </main>
                <Footer />
            </div>
        </>
    );
};

export default Home;
