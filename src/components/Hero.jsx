import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Parallax-like effect */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/Desktop 01.jpg"
                    alt="Cinematic Wedding Photography"
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
            </div>

            <div className="container mx-auto px-4 z-10 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <h2 className="text-sm md:text-base uppercase tracking-[0.3em] mb-6 text-accent font-medium">
                        Premium Photography Studio
                    </h2>
                    <h1 className="font-serif text-4xl md:text-7xl lg:text-8xl mb-8 leading-tight tracking-tight">
                        Capturing Life's <br />
                        <span className="italic text-accent">
                            Masterpieces
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-12 font-light tracking-wide leading-relaxed">
                        We don't just take photos; we craft visual legacies that tell your unique story with timeless elegance.
                    </p>

                    <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                        <a href="#contact" className="btn-accent min-w-[200px] text-center">
                            Book Your Session
                        </a>
                        <Link to="/gallery" className="px-8 py-3 border border-white/30 text-white font-medium rounded-full hover:bg-white/10 transition-all duration-300 backdrop-blur-sm min-w-[200px] text-center">
                            View Portfolio
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
            >
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-white/80 rounded-full" />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
