import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Sarah & James",
        role: "Wedding Couple",
        content: "i5 Photography captured our wedding day perfectly. The team was professional, unobtrusive, and the photos are absolutely stunning. We couldn't be happier!"
    },
    {
        name: "Emily Chen",
        role: "Portrait Session",
        content: "I needed professional headshots for my portfolio, and the results were amazing. They made me feel comfortable and confident throughout the shoot."
    },
    {
        name: "Michael & David",
        role: "Engagement Shoot",
        content: "The photos are breathtaking! They have a unique eye for lighting and composition. Highly recommend for anyone looking for premium photography."
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="section-padding bg-surface relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-20">
                    <span className="text-accent uppercase tracking-[0.2em] text-xs font-bold">Testimonials</span>
                    <h2 className="text-4xl md:text-6xl font-serif text-primary mt-4 mb-6">Client Stories</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-white p-10 rounded-none border-l-4 border-accent shadow-sm hover:shadow-xl transition-all duration-300 relative group"
                        >
                            <div className="text-accent/20 mb-6">
                                <Quote size={40} className="transform rotate-180" />
                            </div>

                            <p className="text-gray-600 leading-relaxed italic mb-8 text-lg font-light">
                                "{testimonial.content}"
                            </p>

                            <div className="flex flex-col">
                                <h4 className="font-serif font-bold text-xl text-primary">{testimonial.name}</h4>
                                <p className="text-sm text-accent font-medium uppercase tracking-wider mt-1">{testimonial.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
