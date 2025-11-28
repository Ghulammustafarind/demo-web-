import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import userPhoto from '../assets/peace_pink_blazer.jpg';

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();
    const { cartCount, setIsCartOpen } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Outreach', path: '/outreach' },
        { name: 'Training', path: '/training' },
        { name: 'Events', path: '/events' },
        { name: 'Partner', path: '/partner' },
        { name: 'Donate', path: '/payment' },
        { name: 'Store', path: '/store' },
        { name: 'Cart', path: '/cart' },
        { name: 'Booking Request', path: '/bookings' },
    ];

    const isLightPage = ['/outreach', '/store', '/payment', '/contact', '/cart', '/bookings'].includes(location.pathname);
    const textColor = isScrolled || isLightPage ? 'text-secondary' : 'text-white';
    const logoColor = isScrolled || isLightPage ? 'text-secondary' : 'text-white';

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm py-4 shadow-lg' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className={`text-2xl font-serif font-bold tracking-widest flex items-center gap-4 ${logoColor}`}>
                    <img
                        src={userPhoto}
                        alt="The Peace Experience"
                        className="w-12 h-12 rounded-full border-2 border-white object-cover"
                    />
                    <span>The Peace <span className="text-primary">Experience</span></span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors ${location.pathname === link.path ? 'text-primary' : textColor}`}
                        >
                            {link.name}
                        </Link>
                    ))}

                    {/* Cart Icon */}
                    <button
                        onClick={() => setIsCartOpen(true)}
                        className={`relative hover:text-primary transition-colors ${textColor}`}
                    >
                        <ShoppingBag className="w-5 h-5" />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-primary text-secondary text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center gap-4">
                    <button
                        onClick={() => setIsCartOpen(true)}
                        className={`relative hover:text-primary transition-colors ${textColor}`}
                    >
                        <ShoppingBag className="w-5 h-5" />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-primary text-secondary text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </button>
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className={`${textColor} focus:outline-none`}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-secondary border-t border-white/10 overflow-hidden"
                    >
                        <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors ${location.pathname === link.path ? 'text-primary' : 'text-white'}`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
