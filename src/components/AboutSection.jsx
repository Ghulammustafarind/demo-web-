import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AboutSection = () => {
    return (
        <section id="about" className="py-20 bg-white text-secondary relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row items-center gap-16">

                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="md:w-1/2 relative"
                    >
                        <div className="relative z-10 rounded-t-full overflow-hidden border-4 border-white shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                                alt="Dr. Tiffany K. Jordan"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                        {/* Curved Text Decoration Placeholder */}
                        <div className="absolute top-10 -right-10 text-secondary font-bold tracking-widest uppercase transform rotate-90 origin-left hidden md:block">
                            Dr. Tiffany K. Jordan
                        </div>
                    </motion.div>

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="md:w-1/2"
                    >
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-400 mb-2">
                            MEET THE
                        </h2>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8">
                            FOUNDER
                        </h2>
                        <p className="text-gray-500 text-lg leading-relaxed mb-6">
                            Dr. Tiffany K. Jordan is a prophetic advisor and coach, intercessor, entrepreneur, and apostolic visionary leader. For more than a decade, she has catapulted business leaders and organizations across the globe into greater positions of influence, productivity, and profitability by teaching them how to align with purpose and hear the voice of God.
                        </p>

                        <Link to="/about" className="inline-block bg-primary text-secondary px-8 py-3 font-bold uppercase tracking-widest hover:bg-secondary hover:text-white transition-all duration-300 rounded">
                            Read More
                        </Link>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default AboutSection;
