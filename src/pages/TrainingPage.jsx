import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Video, Users, ArrowRight, CheckCircle } from 'lucide-react';

const TrainingPage = () => {
    const courses = [
        {
            id: 1,
            title: "Kingdom Finance Masterclass",
            description: "Unlock the secrets to biblical wealth creation and management. Learn how to steward resources for Kingdom impact.",
            image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            modules: "6 Modules",
            duration: "4 Weeks"
        },
        {
            id: 2,
            title: "Prophetic Activation",
            description: "Discover your voice and learn to hear God clearly. A practical guide to operating in the prophetic.",
            image: "https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            modules: "8 Modules",
            duration: "6 Weeks"
        },
        {
            id: 3,
            title: "Leadership Essentials",
            description: "Equipping the next generation of leaders with the character and competence to lead effectively.",
            image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            modules: "5 Modules",
            duration: "Self-Paced"
        }
    ];

    return (
        <div className="pt-20 bg-secondary min-h-screen text-white font-sans">
            {/* Hero Section */}
            <div className="relative py-24 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 z-0"></div>
                <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-serif font-bold mb-6"
                    >
                        Training & <span className="text-primary">Equipping</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-400 max-w-2xl mx-auto mb-12"
                    >
                        Empowering you with the knowledge and spiritual tools to fulfill your God-given mandate.
                    </motion.p>
                </div>
            </div>

            {/* Featured Courses */}
            <div className="container mx-auto px-4 md:px-8 pb-20">
                <div className="grid md:grid-cols-3 gap-8">
                    {courses.map((course, index) => (
                        <motion.div
                            key={course.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-colors group"
                        >
                            <div className="h-48 overflow-hidden">
                                <img
                                    src={course.image}
                                    alt={course.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-8">
                                <div className="flex gap-4 text-sm text-primary font-bold uppercase tracking-wider mb-4">
                                    <span className="flex items-center gap-1"><BookOpen size={14} /> {course.modules}</span>
                                    <span className="flex items-center gap-1"><Video size={14} /> {course.duration}</span>
                                </div>
                                <h3 className="text-2xl font-serif font-bold mb-3">{course.title}</h3>
                                <p className="text-gray-400 mb-6 line-clamp-3">{course.description}</p>
                                <button className="w-full border border-white/20 py-3 font-bold uppercase tracking-widest hover:bg-primary hover:text-secondary hover:border-primary transition-all">
                                    Learn More
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Waitlist Section */}
            <div className="bg-white text-secondary py-20">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="md:w-1/2">
                            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Join the Academy Waitlist</h2>
                            <p className="text-gray-600 text-lg mb-8">
                                Be the first to know when new courses launch. Get exclusive access to early-bird pricing and bonus materials.
                            </p>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 font-bold">
                                    <CheckCircle className="text-primary" /> First access to new content
                                </li>
                                <li className="flex items-center gap-3 font-bold">
                                    <CheckCircle className="text-primary" /> Exclusive community access
                                </li>
                                <li className="flex items-center gap-3 font-bold">
                                    <CheckCircle className="text-primary" /> Monthly live Q&A sessions
                                </li>
                            </ul>
                        </div>
                        <div className="md:w-1/2 w-full">
                            <form
                                className="bg-gray-50 p-8 rounded-2xl shadow-lg border border-gray-100"
                                onSubmit={async (e) => {
                                    e.preventDefault();
                                    const email = e.target.email.value;
                                    try {
                                        const res = await fetch('/api/newsletter', {
                                            method: 'POST',
                                            headers: { 'Content-Type': 'application/json' },
                                            body: JSON.stringify({ email })
                                        });
                                        if (res.ok) {
                                            alert('You have been added to the waitlist!');
                                            e.target.reset();
                                        } else {
                                            alert('Something went wrong. Please try again.');
                                        }
                                    } catch (err) {
                                        console.error(err);
                                        alert('Network error. Please try again.');
                                    }
                                }}
                            >
                                <div className="mb-6">
                                    <label className="block text-sm font-bold mb-2 uppercase tracking-wider">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        className="w-full p-4 bg-white border border-gray-200 rounded focus:outline-none focus:border-primary transition-colors"
                                        placeholder="Enter your email"
                                    />
                                </div>
                                <button className="w-full bg-secondary text-white py-4 font-bold uppercase tracking-widest hover:bg-primary hover:text-secondary transition-all shadow-lg">
                                    Join Waitlist
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TrainingPage;
