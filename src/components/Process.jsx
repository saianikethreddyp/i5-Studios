import React from 'react';
import { motion } from 'framer-motion';

const steps = [
    {
        id: 1,
        title: "Consultation",
        description: "We meet to discuss your vision, style preferences, and specific needs to ensure we capture exactly what you're looking for.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.18.063-2.33.155-3.456.279-.166.018-.333.038-.499.06m3.27 4.055a4.872 4.872 0 0 1-.634-2.852c0-2.692 2.183-4.875 4.875-4.875s4.875 2.183 4.875 4.875c0 1.005-.312 1.93-.837 2.688m-6.38 2.747c.59.1 1.192.173 1.802.21 1.02.062 2.05.094 3.09.094 1.04 0 2.07-.032 3.09-.094a6.87 6.87 0 0 0 2.69-.746M12 12.75l-2.25 2.25 2.25 2.25M12 12.75l2.25 2.25-2.25 2.25" />
            </svg>
        )
    },
    {
        id: 2,
        title: "The Shoot",
        description: "A guided, stress-free session where we create a comfortable atmosphere to capture natural, authentic moments.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
            </svg>
        )
    },
    {
        id: 3,
        title: "Editing",
        description: "We meticulously select and edit the best shots, applying our signature color grading and retouching for a premium look.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l2.846-.813a1.126 1.126 0 0 0 .417-.22l10.35-10.35a1.125 1.125 0 0 0 0-1.591l-2.98-2.98a1.125 1.125 0 0 0-1.591 0L7.65 13.083a1.126 1.126 0 0 0-.22.417Zm0 0L12.5 12.5" />
            </svg>
        )
    },
    {
        id: 4,
        title: "Delivery",
        description: "You receive your high-resolution images in a beautiful online gallery, ready to download, share, and print.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
            </svg>
        )
    }
];

const Process = () => {
    return (
        <section className="section-padding bg-neutral-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="text-accent uppercase tracking-[0.2em] text-xs font-bold">Workflow</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-primary mt-4">How It Works</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-gray-200 -z-10 transform -translate-y-1/2"></div>

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 relative"
                        >
                            <div className="w-16 h-16 mx-auto bg-primary text-white rounded-full flex items-center justify-center mb-6 shadow-lg relative z-10">
                                {step.icon}
                            </div>
                            <h3 className="text-xl font-serif text-primary mb-4 text-center">{step.title}</h3>
                            <p className="text-gray-600 text-center leading-relaxed text-sm">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
