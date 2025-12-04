
import React from 'react';
import { Heart, Camera, Users, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
    {
        icon: <Heart size={32} />,
        title: "Pre-Wedding",
        description: "Capture the romance and excitement before your big day with our creative pre-wedding sessions.",
        image: "/assets/services/service-1.png"
    },
    {
        icon: <Camera size={32} />,
        title: "Wedding Day",
        description: "Documenting every tear, smile, and vow. We tell the beautiful story of your wedding day.",
        image: "/assets/services/service-2.png"
    },
    {
        icon: <Users size={32} />,
        title: "Portraits",
        description: "Professional portraits for individuals, families, or corporate needs. Show your best self.",
        image: "/assets/services/service-3.png"
    },
    {
        icon: <Star size={32} />,
        title: "Events",
        description: "From birthdays to corporate galas, we ensure no important moment goes unnoticed.",
        image: "/assets/services/service-4.png"
    }
];

const Services = () => {
    return (
        <section id="services" className="section-padding bg-surface">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <span className="text-accent uppercase tracking-[0.2em] text-xs font-bold">Our Expertise</span>
                    <h2 className="text-4xl md:text-6xl font-serif text-primary mt-4 mb-6">Curated Services</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light">
                        We provide a comprehensive range of photography services tailored to meet your unique needs.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                        >
                            {/* Image Container */}
                            <div className="aspect-[4/3] overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="text-accent mb-4">{service.icon}</div>
                                <h3 className="text-2xl font-serif font-bold mb-3 text-primary">{service.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
