import React from 'react';
import { motion } from 'framer-motion';
import { Play, Instagram, FileText, Lock } from 'lucide-react';

const MediaSection = () => {
    const sermons = [
        { title: "Birthing Your Miracle", duration: "45 min" },
        { title: "The Anointing Flows", duration: "52 min" },
        { title: "Kingdom Economics 101", duration: "38 min" }
    ];

    return (
        <section className="py-20 bg-secondary text-white relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-8">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <h3 className="text-primary uppercase tracking-widest text-sm font-bold mb-2">
                        Media Gateway
                    </h3>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
                        Binge the <span className="text-primary">Fire</span>
                    </h2>
                    <div className="w-24 h-1 bg-primary mx-auto" />
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-20">
                    {/* Latest Sermons */}
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-2xl font-serif font-bold mb-6 flex items-center">
                            <Play className="w-6 h-6 text-primary mr-3" /> Latest Sermons
                        </h3>
                        <div className="grid md:grid-cols-3 gap-4">
                            {sermons.map((sermon, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -5 }}
                                    className="bg-white/5 border border-white/10 p-6 rounded-lg cursor-pointer hover:border-primary transition-colors group"
                                >
                                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                                        <Play className="w-5 h-5 text-primary group-hover:text-secondary" />
                                    </div>
                                    <h4 className="font-bold text-lg mb-2 leading-tight">{sermon.title}</h4>
                                    <p className="text-sm text-gray-400">{sermon.duration}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Reels Placeholder */}
                    <div>
                        <h3 className="text-2xl font-serif font-bold mb-6 flex items-center">
                            <Instagram className="w-6 h-6 text-primary mr-3" /> 60-Second Prophecy
                        </h3>
                        <div className="bg-gradient-to-br from-purple-900 to-secondary border border-white/10 h-64 rounded-lg flex items-center justify-center relative overflow-hidden group cursor-pointer">
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                            <div className="text-center relative z-10 p-6">
                                <Instagram className="w-12 h-12 text-white mx-auto mb-3" />
                                <p className="font-bold text-lg">Watch Daily Reels</p>
                                <p className="text-sm text-gray-300 mt-2">@TiffanyJordanMinistries</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Email Gated PDF */}
                <div className="bg-primary/10 border border-primary/30 rounded-2xl p-8 md:p-12">
                    <div className="flex flex-col md:flex-row items-center gap-10">
                        <div className="md:w-1/3 flex justify-center">
                            <div className="w-48 h-64 bg-white text-secondary flex flex-col items-center justify-center shadow-2xl transform rotate-3 border-4 border-primary">
                                <FileText className="w-16 h-16 text-primary mb-4" />
                                <h4 className="font-serif font-bold text-center px-4">7 Midnight Declarations</h4>
                                <p className="text-xs text-center mt-2 text-gray-500">To End Spiritual Dryness</p>
                            </div>
                        </div>
                        <div className="md:w-2/3">
                            <div className="flex items-center mb-4">
                                <Lock className="w-5 h-5 text-primary mr-2" />
                                <span className="text-primary font-bold uppercase tracking-widest text-sm">Free Resource</span>
                            </div>
                            <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">
                                End Spiritual Dryness <span className="italic text-primary">Tonight</span>
                            </h3>
                            <p className="text-gray-300 mb-8 text-lg">
                                Unlock this exclusive PDF guide containing 7 powerful declarations to shift your atmosphere immediately.
                            </p>

                            <form className="flex flex-col md:flex-row gap-4">
                                <input
                                    type="email"
                                    placeholder="Enter your best email"
                                    className="flex-1 bg-secondary border border-white/20 px-6 py-4 rounded-lg focus:outline-none focus:border-primary text-white"
                                />
                                <button className="bg-primary text-secondary px-8 py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-white transition-colors flex items-center justify-center">
                                    Unlock PDF
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default MediaSection;
