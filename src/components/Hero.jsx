import React from 'react';
import { motion } from 'framer-motion';
import userPhoto from '../assets/user_photo.png';

const Hero = () => {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-secondary">
            {/* Background Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-secondary z-10" />

            {/* Background Image Placeholder - Replace with actual image later */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-50"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1544427920-c49ccfb85579?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80")' }}
            />

            <div className="relative z-20 container mx-auto px-4 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 className="text-primary text-lg md:text-xl uppercase tracking-[0.3em] mb-4 font-medium">
                        Prophetic • Apostolic • Unapologetic
                    </h2>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight">
                        Unlock Your <br className="md:hidden" /> Kingdom Mandate
                    </h1>
                    <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
                        Stop waiting for permission. Step into the supernatural authority that has been yours all along.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center">
                        <button
                            onClick={() => document.getElementById('activate').scrollIntoView({ behavior: 'smooth' })}
                            className="bg-white text-secondary px-8 py-4 font-bold uppercase tracking-widest hover:bg-primary hover:text-secondary transition-all duration-300 border-2 border-transparent hover:border-primary"
                        >
                            Activate My Breakthrough
                        </button>
                        <a
                            href="#events"
                            className="px-8 py-4 border border-white text-white font-bold uppercase tracking-widest hover:bg-white hover:text-secondary transition-all duration-300"
                        >
                            Upcoming Events
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
