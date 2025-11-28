import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';

const ActivateForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        area: ''
    });
    const [status, setStatus] = useState('idle');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

            const res = await fetch('/api/activate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
                signal: controller.signal
            });
            clearTimeout(timeoutId);

            if (res.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', area: '' });
            } else {
                setStatus('error');
            }
        } catch (err) {
            console.error(err);
            setStatus('error');
        }
    };

    return (
        <section id="activate" className="py-20 bg-secondary text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-primary blur-3xl" />
                <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-primary blur-3xl" />
            </div>

            <div className="container mx-auto px-4 max-w-4xl relative z-10">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                            Join the <span className="text-primary">peace movement</span>
                        </h2>
                        <p className="text-gray-300 text-lg leading-relaxed mb-8">
                            We believe that God wants to activate a new level of breakthrough in your life. Whether it&apos;s in your business, ministry, or personal walk, we want to stand in agreement with you.
                        </p>
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-1 bg-primary" />
                            <span className="uppercase tracking-widest text-sm font-bold text-primary">Join the peace movement</span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/10"
                    >
                        {status === 'success' ? (
                            <div className="text-center py-10">
                                <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                                <h3 className="text-2xl font-bold mb-2">Activation Sent!</h3>
                                <p className="text-gray-300">We are standing in agreement with you.</p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="mt-6 text-primary font-bold hover:underline"
                                >
                                    Send Another
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {status === 'error' && (
                                    <div className="bg-red-500/20 border border-red-500/50 text-white p-4 rounded-lg text-center">
                                        <p className="font-bold">Activation Failed</p>
                                        <p className="text-sm">Please check your connection and try again.</p>
                                    </div>
                                )}
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-300">Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                        placeholder="Enter your name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-300">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                        placeholder="Enter your email"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-300">Area of Breakthrough</label>
                                    <select
                                        required
                                        value={formData.area}
                                        onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all [&>option]:text-secondary"
                                    >
                                        <option value="">Select an area...</option>
                                        <option value="Business">Business & Finance</option>
                                        <option value="Ministry">Ministry & Calling</option>
                                        <option value="Family">Family & Relationships</option>
                                        <option value="Health">Health & Wellness</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="w-full bg-primary text-secondary font-bold py-4 rounded-lg uppercase tracking-widest hover:bg-white transition-colors flex items-center justify-center gap-2"
                                >
                                    {status === 'submitting' ? 'Sending...' : (
                                        <>
                                            Activate Now <Send className="w-4 h-4" />
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ActivateForm;
