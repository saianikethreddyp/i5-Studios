import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '#services' },
        { name: 'Portfolio', path: '#portfolio' },
        { name: 'Testimonials', path: '#testimonials' },
        { name: 'Contact', path: '#contact' },
    ];

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className={`p-2 rounded-full transition-colors ${isScrolled ? 'bg-primary text-white' : 'bg-white/10 text-white backdrop-blur-sm'}`}>
                        <Camera size={24} />
                    </div>
                    <span className={`font-serif text-2xl font-bold tracking-tight ${isScrolled ? 'text-primary' : 'text-white'}`}>
                        i5 Photography
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.path}
                            className={`text-sm font-medium tracking-wide hover:text-accent transition-colors ${isScrolled ? 'text-gray-800' : 'text-white/90'
                                }`}
                        >
                            {link.name}
                        </a>
                    ))}
                    <a href="#contact" className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-0.5 ${isScrolled
                            ? 'bg-primary text-white hover:bg-primary-light shadow-lg hover:shadow-xl'
                            : 'bg-white text-primary hover:bg-gray-100 shadow-lg hover:shadow-xl'
                        }`}>
                        Book Now
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? (
                        <X size={24} className={isScrolled ? 'text-primary' : 'text-white'} />
                    ) : (
                        <Menu size={24} className={isScrolled ? 'text-primary' : 'text-white'} />
                    )}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-md shadow-lg md:hidden py-8 px-4 flex flex-col gap-4 border-t border-gray-100"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.path}
                                className="text-lg font-medium text-gray-800 hover:text-accent text-center"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a href="#contact" className="w-full py-3 bg-primary text-white rounded-full font-medium text-center hover:bg-primary-light transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                            Book Now
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
