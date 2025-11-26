import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const EventsSection = () => {
    const events = [
        {
            id: 1,
            title: "The Trailblazers Retreat™",
            date: "October 24-26, 2024",
            location: "Luxury Resort & Spa, Chicago, IL",
            image: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            description: "A power-packed gathering featuring curated experiences led by some of the nation’s foremost experts. With emphasis on business, finance, relationships, and spiritual development.",
            day: "24",
            month: "OCT"
        },
        {
            id: 2,
            title: "Kingdom Finance Masterclass",
            date: "November 15, 2024",
            location: "Online / Virtual",
            image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            description: "Unlock biblical principles for financial stewardship and wealth generation. Learn how to fund your God-given vision.",
            day: "15",
            month: "NOV"
        },
        {
            id: 3,
            title: "Prophetic Activation Night",
            date: "December 01, 2024",
            location: "Main Sanctuary, Atlanta, GA",
            image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
            description: "An evening of worship, prayer, and prophetic impartation. Come expecting a fresh encounter with the Holy Spirit.",
            day: "01",
            month: "DEC"
        }
    ];

    return (
        <section id="events" className="py-20 bg-white text-secondary">
            <div className="container mx-auto px-4 md:px-8">
                <div className="text-center mb-16">
                    <h3 className="text-primary uppercase tracking-widest text-sm font-bold mb-2">
                        Equipping Leaders
                    </h3>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
                        Upcoming Events
                    </h2>
                    <div className="w-24 h-1 bg-primary mx-auto" />
                </div>

                <div className="space-y-20">
                    {events.map((event, index) => (
                        <div key={event.id} className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'md:grid-flow-col-dense' : ''}`}>
                            {/* Event Image */}
                            <motion.div
                                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className={`relative overflow-hidden group ${index % 2 === 1 ? 'md:col-start-2' : ''}`}
                            >
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
                                <div className="absolute bottom-0 left-0 bg-primary text-secondary px-6 py-4">
                                    <span className="block text-2xl font-bold">{event.month}</span>
                                    <span className="block text-3xl font-serif font-bold">{event.day}</span>
                                </div>
                            </motion.div>

                            {/* Event Details */}
                            <motion.div
                                initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className={`p-6 ${index % 2 === 1 ? 'md:col-start-1' : ''}`}
                            >
                                <h3 className="text-3xl font-serif font-bold mb-4">{event.title}</h3>
                                <p className="text-gray-600 mb-6 leading-relaxed">
                                    {event.description}
                                </p>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center text-gray-700">
                                        <Calendar className="w-5 h-5 text-primary mr-3" />
                                        <span>{event.date}</span>
                                    </div>
                                    <div className="flex items-center text-gray-700">
                                        <MapPin className="w-5 h-5 text-primary mr-3" />
                                        <span>{event.location}</span>
                                    </div>
                                </div>

                                <Link
                                    to={`/register?event=${encodeURIComponent(event.title)}`}
                                    className="inline-block px-8 py-3 bg-secondary text-white font-bold uppercase tracking-widest hover:bg-primary hover:text-secondary transition-all duration-300"
                                >
                                    Register Now
                                </Link>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EventsSection;
