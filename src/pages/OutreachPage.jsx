import React, { useState } from 'react';
import { motion } from 'framer-motion';

const OutreachPage = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        address1: '',
        address2: '',
        cityState: '',
        zipCode: '',
        captcha: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.captcha !== '19') {
            alert('Incorrect captcha. Please try again.');
            return;
        }

        try {
            const res = await fetch('/api/outreach', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const result = await res.json();

            if (res.ok) {
                alert('Thank you for your submission! We will be in touch.');
                setFormData({
                    firstName: '', lastName: '', phone: '', email: '',
                    address1: '', address2: '', cityState: '', zipCode: '', captcha: ''
                });
            } else {
                alert(result.error || 'Submission failed.');
            }
        } catch (err) {
            console.error(err);
            alert('Network error. Please try again.');
        }
    };

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="bg-white min-h-screen font-sans">
            {/* Hero Section */}
            <div className="relative pt-32 pb-20 bg-white overflow-hidden">
                {/* Background Pattern Placeholder */}
                <div className="absolute inset-0 opacity-5 pointer-events-none">
                    <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-gray-300 blur-3xl"></div>
                    <div className="absolute top-40 right-0 w-72 h-72 rounded-full bg-primary blur-3xl"></div>
                </div>

                <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-serif font-bold text-secondary mb-2">
                            OUTREACH
                        </h1>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary mb-8">
                            & MISSIONS
                        </h1>
                        <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto mb-12">
                            Support Tiffany Jordan Ministries as we take the Gospel throughout the world.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4">
                            <button onClick={() => scrollToSection('mission')} className="bg-primary text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-secondary transition-colors">
                                What We Believe
                            </button>
                            <button onClick={() => scrollToSection('salvation')} className="bg-primary text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-secondary transition-colors">
                                Salvation
                            </button>
                            <button onClick={() => scrollToSection('volunteer')} className="bg-primary text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-secondary transition-colors">
                                Volunteer
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Mission Section */}
            <div id="mission" className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="md:w-1/2"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                                alt="Tiffany Jordan"
                                className="w-full h-auto rounded-lg shadow-xl"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="md:w-1/2 text-right"
                        >
                            <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-4 leading-relaxed">
                                “AND HE SAID TO THEM, “GO INTO ALL THE WORLD AND PREACH THE GOSPEL TO ALL CREATION.”
                            </h2>
                            <p className="text-gray-500 font-bold mb-8 uppercase tracking-widest">Mark 16:15</p>

                            <p className="text-gray-600 leading-relaxed text-lg text-left">
                                Tiffany Jordan Ministries has answered the call to take the Gospel of Jesus Christ to the four corners of the Earth. The TJM ministry team responds to the needs of diverse populations through healing and deliverance crusades, revival meetings, and preaching and teaching the gospel worldwide. The team also provides training and equipping solutions to leaders and their teams to strengthen the effectiveness of their ministry efforts. TJM desires to demonstrate being the hands and feet of Jesus on the earth. We endeavor to feed the hungry, provide clothing, shelter and support where God leads us.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Salvation Section */}
            <div id="salvation" className="py-20 bg-secondary text-white">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex flex-col md:flex-row gap-16">
                        {/* Left Text */}
                        <div className="md:w-1/2">
                            <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-2">RECEIVE</h2>
                            <h2 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-8">SALVATION</h2>

                            <p className="italic text-gray-300 mb-8 font-serif text-lg">
                                Romans 10:9-10, “That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved. For with the heart man believeth unto righteousness; and with the mouth confession is made unto salvation.”
                            </p>

                            <p className="text-gray-300 leading-relaxed mb-8">
                                God loves you just the way you are. He sent His only begotten Son Jesus to die for us. Say the prayer below and accept Him into your heart so that He can begin to lead you into the destiny that He has waiting for you.
                            </p>
                        </div>

                        {/* Right Text */}
                        <div className="md:w-1/2">
                            <p className="text-primary italic text-lg mb-8 font-serif leading-relaxed">
                                Father God, I come to You in the name of Your Son Jesus Christ. According to Your word in Romans 10:9-10. I believe with my heart that Jesus Christ is the Son of God and that He died for my sins. I believe that on the third day He was raised from the dead. Forgive me, Lord; I repent of my sins. Lord, Jesus, I ask you now, to come
                            </p>
                            <p className="text-primary italic text-lg mb-8 font-serif leading-relaxed">
                                inside of my heart, live in me and through me. From this day forth, I surrender to You. Heavenly Father, by faith I now confess Jesus Christ as my new Lord and from this day forward, I dedicate my life to serving Him.
                            </p>

                            <p className="text-gray-300 mb-6">
                                If you prayed that prayer, you are now born again. Welcome to the family of God! Old things have passed away and all things have become new.
                            </p>

                            <p className="text-gray-300 mb-8">
                                We would love to hear you. Please take a moment to fill out the form below so we can stay connected with you, and send you next steps after receiving Jesus Christ as your Lord
                            </p>
                        </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="mt-12 max-w-4xl mx-auto space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <input type="text" name="firstName" placeholder="First Name" className="w-full p-4 bg-gray-100 text-secondary rounded" onChange={handleChange} required />
                            <input type="text" name="lastName" placeholder="Last Name" className="w-full p-4 bg-gray-100 text-secondary rounded" onChange={handleChange} required />
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                            <input type="tel" name="phone" placeholder="Phone Number" className="w-full p-4 bg-gray-100 text-secondary rounded" onChange={handleChange} />
                            <input type="email" name="email" placeholder="Email Address" className="w-full p-4 bg-gray-100 text-secondary rounded" onChange={handleChange} required />
                        </div>
                        <input type="text" name="address1" placeholder="Address Line 1" className="w-full p-4 bg-gray-100 text-secondary rounded" onChange={handleChange} />
                        <input type="text" name="address2" placeholder="Address Line 2" className="w-full p-4 bg-gray-100 text-secondary rounded" onChange={handleChange} />
                        <div className="grid md:grid-cols-2 gap-4">
                            <input type="text" name="cityState" placeholder="City/State" className="w-full p-4 bg-gray-100 text-secondary rounded" onChange={handleChange} />
                            <input type="text" name="zipCode" placeholder="Zip Code" className="w-full p-4 bg-gray-100 text-secondary rounded" onChange={handleChange} />
                        </div>

                        <div className="flex justify-end items-center gap-4 mt-4">
                            <span className="text-white font-bold">7 + 12 =</span>
                            <input type="text" name="captcha" className="w-20 p-3 bg-gray-100 text-secondary rounded text-center" onChange={handleChange} required />
                            <button type="submit" className="bg-primary text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-white hover:text-secondary transition-colors">
                                Submit
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Volunteer Section */}
            <div id="volunteer" className="py-20 bg-secondary border-t border-white/10 text-white">
                <div className="container mx-auto px-4 md:px-8">
                    <h2 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-12">VOLUNTEER</h2>

                    <div className="grid md:grid-cols-2 gap-12 mb-16">
                        <div>
                            <p className="text-gray-300 leading-relaxed mb-8">
                                Tiffany Jordan Ministries leads global outreach efforts with a strong focus on impacting women, children, and the underprivileged, including teen/single moms, small businesses, and entrepreneurs.
                            </p>

                            <h3 className="text-xl font-bold text-white border-b border-primary inline-block mb-6 pb-1">General Volunteer Opportunities</h3>
                            <div className="grid grid-cols-2 gap-4 text-gray-300">
                                <div>Prayer</div>
                                <div>Communications</div>
                                <div>Graphics</div>
                                <div>Media</div>
                                <div>Products</div>
                                <div>IT</div>
                                <div>Marketing</div>
                                <div>Administration</div>
                                <div className="col-span-2">Content Development</div>
                            </div>
                        </div>

                        <div>
                            <p className="text-gray-300 leading-relaxed mb-8">
                                Since 2008, TJM has reached thousands by means of food and clothing drives, back-to-school giveaways, literacy training, and more.
                            </p>

                            <h3 className="text-xl font-bold text-white border-b border-primary inline-block mb-6 pb-1">Event Volunteer Opportunities</h3>
                            <div className="grid grid-cols-2 gap-4 text-gray-300">
                                <div>Greeter</div>
                                <div>Prayer</div>
                                <div>Product Sales</div>
                                <div>Usher</div>
                                <div>Altar Worker</div>
                                <div>Media</div>
                                <div>Photographer</div>
                                <div>Videographer</div>
                            </div>
                        </div>
                    </div>

                    <div className="text-center">
                        <button onClick={() => alert('Volunteer form coming soon!')} className="bg-primary text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-lg hover:bg-white hover:text-secondary transition-colors">
                            Click Here To Volunteer
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OutreachPage;
