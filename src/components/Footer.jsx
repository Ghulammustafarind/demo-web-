import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Twitter, Mail, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contact" className="bg-black text-white pt-20 pb-10 border-t border-white/10">
            <div className="container mx-auto px-4 md:px-8">

                {/* Newsletter Section */}
                <div className="max-w-4xl mx-auto text-center mb-20">
                    <p className="text-primary italic font-serif mb-4 text-lg">
                        &quot;P.S. Heaven is leaning over the balcony watching you read this.&quot;
                    </p>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Don&apos;t Miss an Update!</h2>
                    <p className="text-gray-400 mb-8">Subscribe to our mailing list to stay informed on the latest from Tiffany Jordan Ministries.</p>
                    <form
                        className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto"
                        onSubmit={async (e) => {
                            e.preventDefault();
                            const email = e.target.email.value;
                            try {
                                const controller = new AbortController();
                                const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

                                const res = await fetch('/api/newsletter', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ email }),
                                    signal: controller.signal
                                });
                                clearTimeout(timeoutId);

                                const data = await res.json();
                                if (res.ok) {
                                    alert(data.message);
                                    e.target.reset();
                                } else {
                                    alert(data.error);
                                }
                            } catch (err) {
                                console.error(err);
                                alert(err.name === 'AbortError' ? 'Request timed out. Server might be down.' : `Failed to subscribe: ${err.message}`);
                            }
                        }}
                    >
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email address"
                            className="flex-1 bg-white/5 border border-white/10 px-6 py-3 focus:outline-none focus:border-primary text-white transition-colors"
                            required
                        />
                        <button
                            type="submit"
                            className="bg-primary text-secondary px-8 py-3 font-bold uppercase tracking-widest hover:bg-white transition-colors"
                        >
                            Subscribe
                        </button>
                    </form>
                </div>

                <div className="grid md:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <a href="#" className="text-2xl font-serif font-bold tracking-wider block mb-6">
                            <span className="text-primary">TIFFANY JORDAN</span> <span className="text-white">MINISTRIES</span>
                        </a>
                        <p className="text-gray-400 leading-relaxed max-w-sm mb-6">
                            Empowering believers to live by faith, possess the promises of God, and impact the world as Kingdom Ambassadors.
                        </p>
                        <div className="flex space-x-4">
                            <a href="https://www.linkedin.com/in/ghulam-mustafa-rind-488724277/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-secondary transition-colors">
                                <span className="font-bold">in</span>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-primary font-bold uppercase tracking-widest mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">Meet the Founder</Link></li>
                            <li><Link to="/partner" className="text-gray-400 hover:text-white transition-colors">Partner With Us</Link></li>
                            <li><Link to="/store" className="text-gray-400 hover:text-white transition-colors">Shop Resources</Link></li>
                            <li><Link to="/bookings" className="text-gray-400 hover:text-white transition-colors">Book TJ Ministries</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-primary font-bold uppercase tracking-widest mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start text-gray-400">
                                <MapPin className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                                <span>380 E. St. Charles Road, #231<br />Lombard, IL 60148</span>
                            </li>
                            <li className="flex items-center text-gray-400">
                                <Mail className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                                <a href="mailto:info@tiffanyjordanministries.org" className="hover:text-white transition-colors">info@tiffanyjordanministries.org</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="text-center text-gray-600 text-sm">
                    <p className="text-gray-400">&copy; {new Date().getFullYear()} Tiffany Jordan Ministries. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
