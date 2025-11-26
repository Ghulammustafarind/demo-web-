import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Calendar, MapPin } from 'lucide-react';

const RegistrationPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const initialEvent = queryParams.get('event') || '';

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        ticketType: 'general',
        event: initialEvent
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
                body: JSON.stringify(formData)
            });
            const result = await res.json();

            if (res.ok) {
                setStatus('success');
            } else {
                setStatus('error');
                alert(result.error || 'Registration failed.');
            }
        } catch (err) {
            console.error(err);
            setStatus('error');
            alert('Network error. Please try again.');
        }
    };

    if (status === 'success') {
        return (
            <div className="pt-32 pb-20 min-h-screen bg-secondary flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white p-8 rounded-2xl max-w-md w-full text-center shadow-2xl"
                >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h2 className="text-3xl font-serif font-bold text-secondary mb-4">Registration Confirmed!</h2>
                    <p className="text-gray-600 mb-8">
                        You have successfully registered for <span className="font-bold text-primary">{formData.event}</span>.
                        A confirmation email has been sent to {formData.email}.
                    </p>
                    <button
                        onClick={() => navigate('/events')}
                        className="bg-primary text-secondary px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-secondary hover:text-white transition-colors w-full"
                    >
                        Back to Events
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20 min-h-screen bg-secondary text-white">
            <div className="container mx-auto px-4 md:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Event Registration</h1>
                        <p className="text-xl text-gray-400">Secure your spot for an upcoming encounter.</p>
                    </div>

                    <div className="bg-white text-secondary rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
                        {/* Left Side - Image/Info */}
                        <div className="md:w-1/3 bg-gray-100 p-8 flex flex-col justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-secondary/10 z-0"></div>
                            <div className="relative z-10">
                                <h3 className="text-2xl font-serif font-bold mb-6 text-primary">Event Details</h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-1">Selected Event</label>
                                        <p className="font-bold text-lg">{formData.event || 'Select an event'}</p>
                                    </div>
                                    <div className="flex items-center text-gray-600">
                                        <Calendar className="w-5 h-5 mr-3 text-primary" />
                                        <span>Check event date</span>
                                    </div>
                                    <div className="flex items-center text-gray-600">
                                        <MapPin className="w-5 h-5 mr-3 text-primary" />
                                        <span>Check event location</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Form */}
                        <div className="md:w-2/3 p-8 md:p-12">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold mb-2 text-gray-600">Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-primary transition-colors"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2 text-gray-600">Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-primary transition-colors"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold mb-2 text-gray-600">Phone Number</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            required
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-primary transition-colors"
                                            placeholder="(555) 123-4567"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2 text-gray-600">Event Selection</label>
                                        <select
                                            name="event"
                                            required
                                            value={formData.event}
                                            onChange={handleChange}
                                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded focus:outline-none focus:border-primary transition-colors"
                                        >
                                            <option value="" disabled>Select an Event</option>
                                            <option value="The Trailblazers Retreat™">The Trailblazers Retreat™</option>
                                            <option value="Kingdom Finance Masterclass">Kingdom Finance Masterclass</option>
                                            <option value="Prophetic Activation Night">Prophetic Activation Night</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-600">Ticket Type</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <label className={`border rounded-lg p-4 cursor-pointer transition-all ${formData.ticketType === 'general' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50'}`}>
                                            <input
                                                type="radio"
                                                name="ticketType"
                                                value="general"
                                                checked={formData.ticketType === 'general'}
                                                onChange={handleChange}
                                                className="hidden"
                                            />
                                            <div className="font-bold text-secondary">General Admission</div>
                                            <div className="text-sm text-gray-500">Free</div>
                                        </label>
                                        <label className={`border rounded-lg p-4 cursor-pointer transition-all ${formData.ticketType === 'vip' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50'}`}>
                                            <input
                                                type="radio"
                                                name="ticketType"
                                                value="vip"
                                                checked={formData.ticketType === 'vip'}
                                                onChange={handleChange}
                                                className="hidden"
                                            />
                                            <div className="font-bold text-secondary">VIP Experience</div>
                                            <div className="text-sm text-gray-500">$50.00</div>
                                        </label>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="w-full bg-primary text-secondary py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-secondary hover:text-white transition-all duration-300 mt-4 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                                >
                                    {status === 'submitting' ? 'Processing Registration...' : 'Complete Registration'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegistrationPage;
