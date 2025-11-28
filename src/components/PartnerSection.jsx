import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import partnerImage from '../assets/peace_checkered.jpg';

const PartnerSection = () => {
    return (
        <section id="partner" className="bg-secondary text-white relative overflow-hidden">
            <div className="flex flex-col md:flex-row h-full">
                {/* Content Side */}
                <div className="md:w-1/2 p-12 md:p-20 flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-2 text-white">
                            BECOME
                        </h2>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-primary">
                            A PARTNER
                        </h2>
                        <p className="text-gray-300 text-lg leading-relaxed mb-8">
                            Donate to the Peace Experience in their global movements and humanitarian work in America and Africa. Helping the kingdom in diverse ways including sponsoring educational in marginalized countries and supporting girls and God's children globally in need of clean water, access to education, trainings, and good shelters.
                        </p>

                        <ul className="space-y-3 mb-10 text-gray-300">
                            <li>1. Winning Souls</li>
                            <li>2. Conferences & Crusades</li>
                            <li>3. Global Prayer Initiatives</li>
                            <li>4. Outreach & Mission Projects</li>
                            <li>5. Live Streaming</li>
                            <li>6. Empowerment & Training</li>
                        </ul>

                        <Link
                            to="/partner"
                            className="inline-block bg-primary text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-secondary transition-all duration-300 rounded-full"
                        >
                            GET INVOLVED
                        </Link>
                    </motion.div>
                </div>

                {/* Image Side */}
                <div className="md:w-1/2 relative min-h-[500px]">
                    <img
                        src={partnerImage}
                        alt="Partner with us"
                        className="absolute inset-0 w-full h-full object-cover grayscale"
                    />
                    <div className="absolute inset-0 bg-secondary/20 mix-blend-multiply"></div>

                    {/* Decorative Circles Overlay */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute -right-20 -top-20 w-96 h-96 rounded-full border-[40px] border-secondary/30"></div>
                        <div className="absolute -left-20 -bottom-20 w-96 h-96 rounded-full border-[40px] border-secondary/30"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PartnerSection;
