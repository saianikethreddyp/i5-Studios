import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const images = [
    { src: "/009A5117.jpg" }, // Wedding Couple
    { src: "/004.jpg" }, // Bride
    { src: "/009A0627.JPG" }, // Ring
    { src: "/A01I4495.JPG" }, // Portrait
    { src: "/030 copy.jpg" }, // B&W
    { src: "/11-1.jpg" }, // Wide shot
];

const Gallery = () => {
    return (
        <section id="portfolio" className="section-padding bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <span className="text-accent uppercase tracking-[0.2em] text-xs font-bold">Portfolio</span>
                    <h2 className="text-4xl md:text-6xl font-serif text-primary mt-4 mb-6">Captured Moments</h2>
                </div>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative overflow-hidden rounded-lg group shadow-md hover:shadow-xl transition-all duration-300 break-inside-avoid mb-4"
                        >
                            <img
                                src={img.src}
                                alt={`Gallery image ${index + 1}`}
                                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <span className="text-white font-serif italic text-lg tracking-wider">View</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-16">
                    <Link to="/gallery" className="text-primary border-b border-primary pb-1 hover:text-accent hover:border-accent transition-colors uppercase tracking-widest text-sm font-medium">
                        View Full Gallery
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
