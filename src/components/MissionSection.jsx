import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Lightbulb } from 'lucide-react';

const MissionSection = () => {
    const pillars = [
        { id: "ONE", title: "To train and raise up intercessors worldwide." },
        { id: "TWO", title: "Equip businesses to pray." },
        { id: "THREE", title: "Create prayer hubs in every city and nation." },
        { id: "FOUR", title: "Cover the 7 mountains with prayer." },
        { id: "FIVE", title: "Utilize technology to enforce prayer strategically." },
        { id: "SIX", title: "Global prayer saturation." },
        { id: "SEVEN", title: "Creating a model that can be duplicated worldwide." },
        { id: "EIGHT", title: "Uniting the Body of Christ in prayer." },
        { id: "NINE", title: "Winning souls to Jesus Christ." }
    ];

    return (
        <section className="py-20 bg-white text-secondary relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-gray-400">
                        JUST PRAY<span className="text-xs align-top">TM</span> <span className="text-primary">GLOBAL</span>
                    </h2>
                    <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed mb-2">
                        The mission of <span className="font-bold">JUST PRAY<span className="text-xs align-top">TM</span> GLOBAL</span> is to saturate the world with prayer and empower humanity to develop intimacy with God.
                    </p>
                    <p className="text-secondary font-bold italic">
                        Check out our vision pillars.
                    </p>
                </div>

                <div className="relative">
                    {/* Central Map Image Placeholder */}
                    <div className="hidden md:flex justify-center items-center mb-12 md:mb-0 md:absolute md:inset-0 -z-10 opacity-20 md:opacity-100">
                        <Globe className="w-96 h-96 text-primary/20" />
                    </div>

                    <div className="grid md:grid-cols-2 gap-x-48 gap-y-12 relative z-10">
                        {/* Left Column */}
                        <div className="space-y-10">
                            {pillars.slice(0, 5).map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-start gap-4"
                                >
                                    <div className="w-10 h-10 rounded-full border border-primary flex items-center justify-center flex-shrink-0 bg-white">
                                        <Lightbulb className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-secondary uppercase text-sm mb-1">{item.id}</h4>
                                        <p className="text-gray-500 text-sm leading-snug">{item.title}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Right Column */}
                        <div className="space-y-10 md:mt-12">
                            {pillars.slice(5).map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-start gap-4"
                                >
                                    <div className="w-10 h-10 rounded-full border border-primary flex items-center justify-center flex-shrink-0 bg-white">
                                        <Lightbulb className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-secondary uppercase text-sm mb-1">{item.id}</h4>
                                        <p className="text-gray-500 text-sm leading-snug">{item.title}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MissionSection;
