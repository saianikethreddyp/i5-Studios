import React from 'react';
import { Camera, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary text-white pt-20 pb-10 border-t border-white/10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="p-2 bg-accent rounded-full text-primary">
                                <Camera size={20} />
                            </div>
                            <span className="font-serif text-2xl font-bold text-white">i5 Photography</span>
                        </div>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Capturing the essence of life's most beautiful moments with passion and precision.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-6 text-accent">Quick Links</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><a href="#" className="hover:text-accent transition-colors">Home</a></li>
                            <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
                            <li><a href="#portfolio" className="hover:text-accent transition-colors">Portfolio</a></li>
                            <li><a href="#testimonials" className="hover:text-accent transition-colors">Testimonials</a></li>
                            <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-6 text-accent">Services</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li><a href="#" className="hover:text-accent transition-colors">Wedding Photography</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Pre-Wedding Shoots</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Portrait Sessions</a></li>
                            <li><a href="#" className="hover:text-accent transition-colors">Event Coverage</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-6 text-accent">Contact Us</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin size={20} className="text-accent shrink-0 mt-1" />
                                <span>123 Photography Lane, Creative District, NY 10001</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={20} className="text-accent shrink-0" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={20} className="text-accent shrink-0" />
                                <span>hello@i5photography.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} i5 Photography. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
