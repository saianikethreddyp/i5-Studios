import React from 'react';
import { motion } from 'framer-motion';

const stats = [
    { id: 1, value: "500+", label: "Shoots Delivered" },
    { id: 2, value: "5+", label: "Years Experience" },
    { id: 3, value: "100%", label: "Client Satisfaction" },
    { id: 4, value: "50+", label: "Destinations" },
];

const Stats = () => {
    return (
        <section className="py-20 bg-primary text-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="px-4"
                        >
                            <h3 className="text-4xl md:text-5xl font-serif font-bold mb-2 text-accent">
                                {stat.value}
                            </h3>
                            <p className="text-sm md:text-base uppercase tracking-wider text-gray-300">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
