import React from 'react';
import { motion } from 'framer-motion';

const AboutPage = () => {
    return (
        <div className="pt-32 pb-20 bg-secondary min-h-screen text-white">
            <div className="container mx-auto px-4 md:px-8 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h3 className="text-primary uppercase tracking-widest text-sm font-bold mb-2 text-center">Our Story</h3>
                    <h1 className="text-4xl md:text-6xl font-serif font-bold mb-8 text-center leading-tight">
                        Birthing a <span className="text-primary">Movement</span>
                    </h1>

                    <div className="prose prose-lg prose-invert mx-auto">
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Tiffany Jordan Ministries is dedicated to empowering individuals to walk in their divine purpose. Through teaching, preaching, and demonstration of the Spirit, we believe in equipping the saints for the work of the ministry. Our mission is to see lives transformed by the power of God&apos;s Word and His Spirit.
                        </p>
                        <p className="mb-6">
                            We are not just a ministry; we are a mandate. We believe in the unadulterated power of the Gospel to save, heal, and deliver. We have seen the impossible bow to the name of Jesus. We have seen gold dust in Walmart parking lots, cancer dissolve in worship, and prodigals run home.
                        </p>
                        <p className="mb-6">
                            Our mission is threefold:
                        </p>
                        <ul className="list-disc pl-6 mb-6 space-y-2 text-gray-300">
                            <li><strong className="text-white">We Preach</strong> the uncompromised Word.</li>
                            <li><strong className="text-white">We Teach</strong> kingdom strategies.</li>
                            <li><strong className="text-white">We Activate</strong> dormant destinies.</li>
                        </ul>
                        <p>
                            Join us as we pursue the heart of God and demonstrate His power to a watching world.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AboutPage;
