import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle } from 'lucide-react';

const RegistrationModal = ({ isOpen, onClose, eventName }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        ticketType: 'general'
    });
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        try {
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, event: eventName })
            });
            const result = await res.json();

            if (res.ok) {
                setStatus('success');
                // Keep modal open to allow receipt viewing
            } else {
                setStatus('error');
                alert(result.error || 'Registration failed.');
            }
        } catch (err) {
            console.error(err);
            setStatus('error');
            alert('Network error. Please try again.');
        }
        // The original instruction had a malformed snippet here.
        // Assuming the intent was to replace the catch block content.
        // If the intent was to add another alert outside the catch,
        // the snippet was syntactically incorrect.
        // Sticking to the most plausible interpretation of the snippet.
    };

    const handleViewReceipt = () => {
        const receiptWindow = window.open('', '_blank');
        const receiptContent = `
            <html>
                <head>
                    <title>Registration Receipt - TJM</title>
                    <style>
                        body { font-family: 'Georgia', serif; padding: 40px; max-width: 600px; mx-auto; color: #333; }
                        .header { text-align: center; border-bottom: 2px solid #D4AF37; padding-bottom: 20px; margin-bottom: 30px; }
                        .logo { font-size: 24px; font-weight: bold; margin-bottom: 10px; }
                        .title { font-size: 18px; text-transform: uppercase; letter-spacing: 2px; color: #555; }
                        .details { margin-bottom: 30px; line-height: 1.6; }
                        .row { display: flex; justify-content: space-between; margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 5px; }
                        .label { font-weight: bold; color: #555; }
                        .footer { text-align: center; font-size: 12px; color: #888; margin-top: 50px; }
                        .btn { display: block; width: 100%; padding: 10px; background: #D4AF37; color: white; text-align: center; text-decoration: none; font-weight: bold; margin-top: 20px; cursor: pointer; border: none; }
                        @media print { .btn { display: none; } }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <div class="logo">Tiffany Jordan Ministries</div>
                        <div class="title">Official Receipt</div>
                    </div>
                    <div class="details">
                        <div class="row"><span class="label">Event:</span> <span>${eventName}</span></div>
                        <div class="row"><span class="label">Attendee:</span> <span>${formData.name}</span></div>
                        <div class="row"><span class="label">Email:</span> <span>${formData.email}</span></div>
                        <div class="row"><span class="label">Ticket Type:</span> <span style="text-transform: capitalize;">${formData.ticketType}</span></div>
                        <div class="row"><span class="label">Date Issued:</span> <span>${new Date().toLocaleDateString()}</span></div>
                        <div class="row"><span class="label">Status:</span> <span style="color: green; font-weight: bold;">CONFIRMED</span></div>
                    </div>
                    <div class="footer">
                        <p>Thank you for registering! Please present this receipt at the event check-in.</p>
                        <p>Tiffany Jordan Ministries | Pakistan</p>
                    </div>
                    <button class="btn" onclick="window.print()">Print Receipt</button>
                </body>
            </html>
        `;
        receiptWindow.document.write(receiptContent);
        receiptWindow.document.close();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-white text-secondary rounded-2xl w-full max-w-md overflow-hidden shadow-2xl relative"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-gray-400 hover:text-secondary transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <div className="p-8">
                            {status === 'success' ? (
                                <div className="text-center py-10">
                                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="w-8 h-8 text-green-600" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-green-600 mb-2">Registered!</h3>
                                    <p className="text-gray-600 mb-6">See you at {eventName}!</p>

                                    <button
                                        onClick={handleViewReceipt}
                                        className="w-full bg-secondary text-white py-3 font-bold uppercase tracking-widest hover:bg-primary hover:text-secondary transition-colors"
                                    >
                                        View & Print Receipt
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h2 className="text-2xl font-serif font-bold mb-2">Event Registration</h2>
                                    <p className="text-gray-500 mb-6">Secure your spot for {eventName}</p>

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-bold mb-1">Full Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="w-full p-3 border border-gray-200 rounded focus:outline-none focus:border-primary"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold mb-1">Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="w-full p-3 border border-gray-200 rounded focus:outline-none focus:border-primary"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold mb-1">Phone Number</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                required
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full p-3 border border-gray-200 rounded focus:outline-none focus:border-primary"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold mb-1">Ticket Type</label>
                                            <select
                                                name="ticketType"
                                                value={formData.ticketType}
                                                onChange={handleChange}
                                                className="w-full p-3 border border-gray-200 rounded focus:outline-none focus:border-primary"
                                            >
                                                <option value="general">General Admission - Free</option>
                                                <option value="vip">VIP Experience - $50</option>
                                            </select>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={status === 'submitting'}
                                            className="w-full bg-primary text-secondary py-3 font-bold uppercase tracking-widest hover:bg-secondary hover:text-white transition-colors mt-4"
                                        >
                                            {status === 'submitting' ? 'Registering...' : 'Confirm Registration'}
                                        </button>
                                    </form>
                                </>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default RegistrationModal;
