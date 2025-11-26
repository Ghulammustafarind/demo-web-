import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingBanner = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 2000);
        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 max-w-sm w-full"
            >
                <div className="bg-primary text-secondary p-6 rounded-lg shadow-2xl relative border-2 border-white">
                    <button
                        onClick={() => setIsVisible(false)}
                        className="absolute top-2 right-2 text-secondary/50 hover:text-secondary"
                    >
                        <X size={20} />
                    </button>

                    <h4 className="font-bold uppercase tracking-widest text-sm mb-2">Next Free Masterclass</h4>
                    <h3 className="font-serif font-bold text-xl mb-3">Prophetic Intelligence</h3>

                    <div className="flex gap-2 mb-4 font-mono text-sm">
                        <div className="bg-secondary/10 px-2 py-1 rounded">02 <span className="text-xs">DAYS</span></div>
                        <div className="bg-secondary/10 px-2 py-1 rounded">14 <span className="text-xs">HRS</span></div>
                        <div className="bg-secondary/10 px-2 py-1 rounded">35 <span className="text-xs">MIN</span></div>
                    </div>

                    <button className="w-full bg-secondary text-white py-2 font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-secondary transition-colors">
                        Reserve My Seat
                    </button>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default FloatingBanner;
