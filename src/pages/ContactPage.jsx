import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

const ContactPage = () => {
    return (
        <div className="pt-32 pb-20 bg-secondary min-h-screen text-white">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Contact Us</h1>
                    <p className="text-gray-400 text-lg">We would love to hear from you. Reach out for prayer, booking, or inquiries.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center flex-shrink-0 text-primary">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Location</h3>
                                <p className="text-gray-400">Pakistan</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center flex-shrink-0 text-primary">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Email</h3>
                                <a href="mailto:ghulam.mustafa.rind2001@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                                    ghulam.mustafa.rind2001@gmail.com
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center flex-shrink-0 text-primary">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Phone</h3>
                                <a href="tel:3304969154" className="text-gray-400 hover:text-white transition-colors">
                                    3304969154
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form
                        className="space-y-6 bg-white/5 p-8 rounded-lg border border-white/10"
                        onSubmit={async (e) => {
                            e.preventDefault();
                            const formData = new FormData(e.target);
                            const data = Object.fromEntries(formData.entries());
                            try {
                                const res = await fetch('/api/contact', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify(data)
                                });
                                const result = await res.json();
                                if (res.ok) {
                                    alert(result.message);
                                    e.target.reset();
                                } else {
                                    alert(result.error);
                                }
                            } catch (err) {
                                console.error(err);
                                alert('Failed to send message.');
                            }
                        }}
                    >
                        <div>
                            <label className="block text-sm font-bold mb-2 uppercase tracking-wider">Name</label>
                            <input type="text" name="name" required className="w-full bg-black/50 border border-white/10 p-3 rounded focus:outline-none focus:border-primary text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-2 uppercase tracking-wider">Email</label>
                            <input type="email" name="email" required className="w-full bg-black/50 border border-white/10 p-3 rounded focus:outline-none focus:border-primary text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold mb-2 uppercase tracking-wider">Message</label>
                            <textarea name="message" rows="4" required className="w-full bg-black/50 border border-white/10 p-3 rounded focus:outline-none focus:border-primary text-white"></textarea>
                        </div>
                        <button type="submit" className="w-full bg-primary text-secondary py-3 font-bold uppercase tracking-widest hover:bg-white transition-colors">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
