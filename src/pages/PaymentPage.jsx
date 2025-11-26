import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, Mail, ShoppingCart } from 'lucide-react';

const PaymentPage = () => {
    return (
        <div className="pt-32 pb-20 bg-white min-h-screen text-secondary">
            <div className="container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-serif font-bold text-secondary mb-2">WAYS TO</h2>
                    <h2 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-8">DONATE</h2>
                    <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
                        Thank you for your generous donation to Tiffany Jordan Ministries! Donations can be made online via Pushpay, by mobile via text-to-give, by mail, by CashApp, and through Amazon Smile.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Online Giving Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col items-center"
                    >
                        <div className="w-24 h-24 mb-6 text-gray-300">
                            <Monitor className="w-full h-full stroke-1" />
                        </div>
                        <h3 className="text-3xl font-serif font-bold text-secondary mb-8">ONLINE GIVING</h3>

                        <div className="space-y-8 w-full max-w-sm">
                            <div>
                                <h4 className="text-primary font-bold uppercase tracking-widest mb-2">VIA PAYPAL</h4>
                                <p className="text-gray-500 text-sm">
                                    Click <a href="#" className="text-primary font-bold italic hover:underline">here</a> to make a one time or recurring payment to Tiffany Jordan Ministries.
                                </p>
                            </div>

                            <div>
                                <h4 className="text-primary font-bold uppercase tracking-widest mb-2">VIA PUSHPAY</h4>
                                <p className="text-gray-500 text-sm">
                                    Click <a href="#" className="text-primary font-bold italic hover:underline">here</a> to make a one time or recurring payment to Tiffany Jordan Ministries.
                                </p>
                            </div>

                            <div>
                                <h4 className="text-primary font-bold uppercase tracking-widest mb-2">VIA AMAZON</h4>
                                <p className="text-gray-500 text-sm">
                                    Click <a href="#" className="text-primary font-bold italic hover:underline">here</a> to make a one time to Tiffany Jordan Ministries via Amazon&apos;s charity initiative entitled Amazon Smile.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* By Mail Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-col items-center"
                    >
                        <div className="w-24 h-24 mb-6 text-gray-300">
                            <Smartphone className="w-full h-full stroke-1" />
                        </div>
                        <h3 className="text-3xl font-serif font-bold text-secondary mb-8">BY MAIL</h3>

                        <div className="w-full max-w-sm">
                            <h4 className="text-primary font-bold uppercase tracking-widest mb-4">ADDRESS AND MAIL YOUR CHECK TO:</h4>
                            <div className="text-gray-500 leading-relaxed mb-8">
                                <p>Tiffany Jordan Ministries</p>
                                <p>380 E. St. Charles Road, #231</p>
                                <p>Lombard, IL 60148</p>
                            </div>
                            <p className="text-gray-400 text-sm italic">
                                *For proper attribution, please make sure your name and address are on the check.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
