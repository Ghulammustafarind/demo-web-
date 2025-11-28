import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PartnerPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
        captcha: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simple captcha check (11 + 10 = 21)
        if (formData.captcha !== '21') {
            alert('Incorrect math calculation.');
            return;
        }
        alert('Thank you for your message!');
        setFormData({ name: '', email: '', message: '', captcha: '' });
    };

    return (
        <div className="pt-32 pb-20 bg-secondary min-h-screen text-white flex items-center justify-center">
            <div className="container mx-auto px-4 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white text-secondary p-8 md:p-12 rounded-2xl shadow-2xl"
                >
                    <div className="text-center mb-10">
                        <p className="text-primary font-bold uppercase tracking-widest mb-2">Partner With Us</p>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Make a Pledge</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Complete the form below to get started.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="6"
                                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                            ></textarea>
                        </div>

                        <div className="flex flex-col md:flex-row items-center justify-end gap-4">
                            <div className="flex items-center gap-2">
                                <span className="text-gray-600 font-bold">11 + 10 =</span>
                                <input
                                    type="text"
                                    name="captcha"
                                    value={formData.captcha}
                                    onChange={handleChange}
                                    className="w-20 p-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-primary text-center"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="bg-primary text-secondary px-10 py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-secondary hover:text-white transition-all shadow-lg"
                            >
                                Submit
                            </button>
                        </div>
                    </form>

                    <div className="mt-12 text-center text-gray-500 text-sm leading-relaxed max-w-3xl mx-auto">
                        <p className="mb-4">
                            Donate to the Peace Experience in their global movements and humanitarian work in America and Africa. Helping the kingdom in diverse ways including sponsoring educational in marginalized countries and supporting girls and God's children globally in need of clean water, access to education, trainings, and good shelters.
                        </p>
                        <p>
                            The same anointing and divine favor that is upon the ministry will flow to you as you help us to fulfill the vision that God has given.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default PartnerPage;
