import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

const CartPage = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
    const navigate = useNavigate();

    return (
        <div className="pt-32 pb-20 bg-white min-h-screen text-secondary">
            <div className="container mx-auto px-4 md:px-8">
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-12 text-center">Your Shopping Cart</h1>

                {cart.length === 0 ? (
                    <div className="text-center py-20">
                        <ShoppingBag className="w-24 h-24 mx-auto text-gray-200 mb-6" />
                        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
                        <p className="text-gray-500 mb-8">Looks like you haven&apos;t added anything to your cart yet.</p>
                        <Link
                            to="/store"
                            className="inline-block bg-primary text-secondary px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-secondary hover:text-white transition-colors"
                        >
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Cart Items */}
                        <div className="lg:w-2/3 space-y-8">
                            {cart.map((item) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="flex gap-6 border-b border-gray-100 pb-8"
                                >
                                    <div className="w-32 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-xl font-serif font-bold">{item.title}</h3>
                                            <p className="text-lg font-bold text-primary">{item.price}</p>
                                        </div>
                                        <p className="text-gray-500">Your cart is empty. Let&apos;s fill it with some blessings!</p> {/* Placeholder for size if needed */}

                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center border border-gray-200 rounded-lg">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="p-2 hover:bg-gray-100 text-gray-500 transition-colors"
                                                >
                                                    <Minus className="w-4 h-4" />
                                                </button>
                                                <span className="px-4 font-bold text-secondary">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="p-2 hover:bg-gray-100 text-gray-500 transition-colors"
                                                >
                                                    <Plus className="w-4 h-4" />
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-gray-400 hover:text-red-500 transition-colors flex items-center gap-2 text-sm font-bold uppercase tracking-wider"
                                            >
                                                <Trash2 className="w-4 h-4" /> Remove
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className="lg:w-1/3">
                            <div className="bg-gray-50 p-8 rounded-2xl sticky top-32">
                                <h3 className="text-xl font-serif font-bold mb-6">Order Summary</h3>
                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Subtotal</span>
                                        <span>${cartTotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Shipping</span>
                                        <span>Calculated at checkout</span>
                                    </div>
                                    <div className="border-t border-gray-200 pt-4 flex justify-between text-xl font-bold text-secondary">
                                        <span>Total</span>
                                        <span>${cartTotal.toFixed(2)}</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => navigate('/payment')}
                                    className="w-full bg-primary text-secondary py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-secondary hover:text-white transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
                                >
                                    Checkout <ArrowRight className="w-5 h-5" />
                                </button>
                                <p className="text-xs text-gray-500 mt-4 text-center">
                                    Secure Checkout. Satisfaction Guaranteed.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartPage;
