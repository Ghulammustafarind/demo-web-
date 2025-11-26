import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Search } from 'lucide-react';

const products = [
    {
        id: 1,
        title: "The Praying CEO",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        price: "$29.99"
    },
    {
        id: 2,
        title: "Just Pray",
        image: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        price: "$24.99"
    },
    {
        id: 3,
        title: "Business Without Limits",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        price: "$39.99"
    },
    {
        id: 4,
        title: "2021 The Trailblazers Retreat | Mp3",
        image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        price: "$297.00"
    },
    {
        id: 5,
        title: "2021 The Trailblazers Retreat | Mp4",
        image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        price: "$397.00"
    },
    {
        id: 6,
        title: "[Bundle] 2021 The Trailblazers Retreat",
        image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        price: "$497.00"
    },
    {
        id: 7,
        title: "Life Without Limits Experience",
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        price: "$297.00"
    }
];

import { useCart } from '../context/CartContext';

const StorePage = () => {
    const { addToCart } = useCart();

    return (
        <div className="pt-20 bg-white min-h-screen text-secondary font-sans">
            {/* Hero Section */}
            <div className="flex flex-col md:flex-row items-center bg-white">
                <div className="md:w-1/2 p-12 md:p-24 flex flex-col justify-center">
                    <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
                        Just Pray<br />Store
                    </h1>
                    <p className="text-gray-500 mb-2 uppercase tracking-widest text-sm">SAVE 30% OFF SITEWIDE with code:</p>
                    <p className="text-2xl font-bold mb-6">BLACKFRIDAY</p>
                    <p className="text-gray-600 mb-8 max-w-md">
                        Resources, apparel, accessories, and more for the trailblazers and world changers.
                    </p>
                    <button
                        onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}
                        className="bg-secondary text-white px-8 py-3 font-bold uppercase tracking-widest hover:bg-primary hover:text-secondary transition-all duration-300 self-start"
                    >
                        Go Shopping
                    </button>
                </div>
                <div className="md:w-1/2 h-[600px] relative overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                        alt="Just Pray Store Model"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            {/* Appreciation Section */}
            <div className="py-20 bg-white text-center px-4">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">We Appreciate You!</h2>
                    <p className="text-gray-600 leading-relaxed mb-12">
                        We thank you for taking the time to visit our site. With you in mind we have decided to offer a variety of products from cotton to organic. We value you as a customer and aim to provide a quality product that you feel proud to wear. Our products are not only designed to empower you, but to empower the people who walk by you as you sport your new apparel. Each design is our way of brightening the lives of the masses with inspirational, thought provoking and unique apparel.
                    </p>
                    <div className="text-2xl text-gray-400 mb-8">“</div>
                    <p className="text-xl md:text-2xl font-serif text-gray-700 italic mb-8">
                        I was experiencing some confusion about what to do, then I remembered the Just Pray t-shirt. The trajectory of my entire day changed for the better.
                    </p>
                    <p className="text-gray-500">-Anonymous</p>
                </div>
            </div>

            {/* Product Grid */}
            <div id="products" className="container mx-auto px-4 md:px-8 pb-20">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group cursor-pointer border border-gray-100 p-4 hover:shadow-lg transition-shadow flex flex-col"
                        >
                            <div className="relative overflow-hidden mb-4 aspect-square bg-gray-100">
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-2 right-2">
                                    <button className="p-2 bg-white rounded-full shadow-md hover:text-primary transition-colors">
                                        <Search className="w-4 h-4" />
                                    </button>
                                </div>
                                {/* Quick Add Overlay */}
                                <div className="absolute inset-x-0 bottom-0 bg-white/90 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center">
                                    <button
                                        onClick={() => addToCart(product)}
                                        className="text-sm font-bold uppercase tracking-widest hover:text-primary"
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                            <h3 className="text-center font-serif font-bold mb-2 text-lg group-hover:text-primary transition-colors min-h-[3.5rem] flex items-center justify-center">{product.title}</h3>
                            <p className="text-center text-gray-500 mb-4">{product.price}</p>
                            <button
                                onClick={() => addToCart(product)}
                                className="mt-auto w-full border border-secondary text-secondary py-2 font-bold uppercase text-xs tracking-widest hover:bg-secondary hover:text-white transition-colors"
                            >
                                Add to Cart
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* Pagination Placeholder */}
                <div className="flex justify-center items-center gap-4 mt-12 text-gray-500 text-sm">
                    <span>1 - {products.length} of {products.length} items</span>
                </div>
            </div>

            {/* Store Footer Links */}
            <div className="border-t border-gray-100 py-12">
                <div className="container mx-auto px-4 flex justify-center gap-8 md:gap-16 text-gray-500 text-sm uppercase tracking-widest">
                    <button className="flex flex-col items-center gap-2 hover:text-primary transition-colors">
                        <span className="w-6 h-6 border rounded-full flex items-center justify-center">?</span>
                        My Account
                    </button>
                    <button className="flex flex-col items-center gap-2 hover:text-primary transition-colors">
                        <span className="w-6 h-6 border rounded-full flex items-center justify-center">✓</span>
                        Track Orders
                    </button>
                    <button className="flex flex-col items-center gap-2 hover:text-primary transition-colors">
                        <Heart className="w-6 h-6" />
                        Favorites
                    </button>
                    <button className="flex flex-col items-center gap-2 hover:text-primary transition-colors">
                        <ShoppingBag className="w-6 h-6" />
                        Shopping Bag
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StorePage;
