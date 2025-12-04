import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const allImages = [
    { src: "/003 copy.jpg", span: "col-span-1 md:col-span-2 row-span-2", category: "Wedding" },
    { src: "/004.jpg", span: "col-span-1 row-span-1", category: "Portrait" },
    { src: "/009A0275.jpg", span: "col-span-1 row-span-1", category: "Details" },
    { src: "/009A0627.JPG", span: "col-span-1 row-span-1", category: "Portrait" },
    { src: "/009A4493.jpg", span: "col-span-1 row-span-1", category: "Wedding" },
    { src: "/009A5117.jpg", span: "col-span-1 md:col-span-2 row-span-1", category: "Event" },
    { src: "/009A5799 copy.jpg", span: "col-span-1 row-span-1", category: "Wedding" },
    { src: "/030 copy.jpg", span: "col-span-1 row-span-1", category: "Pre-Wedding" },
    { src: "/04-2.jpg", span: "col-span-1 row-span-2", category: "Portrait" },
    { src: "/06-1.jpg", span: "col-span-1 md:col-span-2 row-span-1", category: "Event" },
    { src: "/07-1.jpg", span: "col-span-1 row-span-1", category: "Wedding" },
    { src: "/1 copy.jpg", span: "col-span-1 row-span-1", category: "Details" },
    { src: "/11-1.jpg", span: "col-span-1 md:col-span-2 row-span-2", category: "Wedding" },
    { src: "/12X18.jpg", span: "col-span-1 row-span-1", category: "Portrait" },
    { src: "/13-1.jpg", span: "col-span-1 row-span-1", category: "Details" },
    { src: "/19-1.jpg", span: "col-span-1 row-span-1", category: "Portrait" },
    { src: "/20X30 Glass Frame 25-05-2023.jpg", span: "col-span-1 row-span-1", category: "Wedding" },
    { src: "/40.JPG", span: "col-span-1 md:col-span-2 row-span-1", category: "Event" },
    { src: "/A01I4495.JPG", span: "col-span-1 row-span-1", category: "Wedding" },
    { src: "/DSC07306-1.jpg", span: "col-span-1 row-span-1", category: "Pre-Wedding" },
    { src: "/DSC07460-1.jpg", span: "col-span-1 row-span-2", category: "Portrait" },
    { src: "/Desktop 01.jpg", span: "col-span-1 md:col-span-2 row-span-1", category: "Event" },
    { src: "/RSK05114 (1).JPG", span: "col-span-1 row-span-1", category: "Wedding" },
    { src: "/RSK05309 (1).JPG", span: "col-span-1 row-span-1", category: "Details" },
    { src: "/Thumbnail 03-05-2025 01.jpg", span: "col-span-1 row-span-1", category: "Portrait" },
    { src: "/Untitled-1-2.jpg", span: "col-span-1 row-span-1", category: "Wedding" },
    { src: "/VRSK4381.JPG", span: "col-span-1 md:col-span-2 row-span-1", category: "Event" },
    { src: "/VRSK8017-1.JPG", span: "col-span-1 row-span-1", category: "Wedding" },
    { src: "/VRSK8074-1.JPG", span: "col-span-1 row-span-1", category: "Pre-Wedding" },
    { src: "/_C7A1611.JPG", span: "col-span-1 row-span-2", category: "Portrait" },
    { src: "/_L6A7792.JPG", span: "col-span-1 md:col-span-2 row-span-1", category: "Event" },
    { src: "/naresh Weds chandu-1.jpg", span: "col-span-1 row-span-1", category: "Wedding" },
];

const AllGallery = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <Helmet>
                <title>Portfolio | i5 Photography</title>
                <meta name="description" content="Explore our complete portfolio of wedding, portrait, and event photography. See the moments we've captured." />
            </Helmet>

            <div className="flex flex-col min-h-screen bg-white">
                <Navbar />

                <main className="flex-grow">
                    <section className="pt-32 pb-20 bg-primary text-white text-center">
                        <div className="container mx-auto px-4">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="font-serif text-3xl md:text-7xl mb-6"
                            >
                                Our Portfolio
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-gray-400 text-lg max-w-2xl mx-auto"
                            >
                                A curated collection of our finest work, capturing love, joy, and timeless beauty.
                            </motion.p>
                        </div>
                    </section>

                    <section className="py-20">
                        <div className="container mx-auto px-4">
                            <div className="columns-1 sm:columns-2 lg:columns-4 gap-4 space-y-4">
                                {allImages.map((img, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.05 }}
                                        className="relative overflow-hidden rounded-lg group shadow-md hover:shadow-xl transition-all duration-300 break-inside-avoid mb-4"
                                    >
                                        <img
                                            src={img.src}
                                            alt={`Gallery image ${index + 1}`}
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100">
                                            <span className="text-accent font-serif italic text-xl tracking-wider mb-2">{img.category}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    );
};

export default AllGallery;
