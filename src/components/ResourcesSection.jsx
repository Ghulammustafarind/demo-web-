import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const products = [
    {
        id: 1,
        title: "21 Days of Fasting & Prayer",
        subtitle: "FOR SPIRITUAL BREAKTHROUGH",
        author: "TIFFANY K. JORDAN",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    },
    {
        id: 2,
        title: "Life Without Limits",
        subtitle: "THINK. BELIEVE. DECREE.",
        author: "DR. TIFFANY K. JORDAN",
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    },
    {
        id: 3,
        title: "Just Pray.",
        subtitle: "ACTIVATING GOD'S ORIGINAL TECHNOLOGY",
        author: "DR. TIFFANY K. JORDAN",
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
    }
];

import { useCart } from '../context/CartContext';

const ResourcesSection = () => {
    const { addToCart } = useCart();

    return (
        <section id="store" className="py-20 bg-gray-50 text-secondary relative overflow-hidden">
            {/* Background Circles */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-5 pointer-events-none">
                <div className="absolute -left-20 top-20 w-96 h-96 rounded-full bg-secondary"></div>
                <div className="absolute right-0 bottom-0 w-[800px] h-[800px] rounded-full bg-secondary"></div>
            </div>

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-2 text-gray-500">
                        RESOURCES
                    </h2>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-primary">
                        TO BUILD YOU UP
                    </h2>
                    <p className="text-gray-500">Buy copies of books written by Peace Udechukwu Ezeka, the "Love yourself, touch of Ankara T-shirts and clothing brand".</p>
                    <div className="mt-8">
                        <Link
                            to="/store"
                            className="inline-block bg-primary text-white px-10 py-3 font-bold uppercase tracking-widest hover:bg-secondary transition-all duration-300 rounded-full"
                        >
                            SHOP NOW
                        </Link>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex flex-col items-center group"
                        >
                            <div className="relative mb-6 shadow-2xl transition-transform duration-300 group-hover:-translate-y-2">
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-64 h-auto object-cover"
                                />
                            </div>
                            <button
                                onClick={() => addToCart({ ...product, price: "$24.99" })} // Adding default price as it's missing in product data
                                className="bg-primary text-white px-8 py-2 rounded-full font-bold uppercase text-sm hover:bg-secondary transition-colors shadow-lg"
                            >
                                BUY
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ResourcesSection;
