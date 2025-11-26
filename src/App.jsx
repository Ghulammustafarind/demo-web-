import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import StorePage from './pages/StorePage';
import PaymentPage from './pages/PaymentPage';
import PartnerPage from './pages/PartnerPage';
import BookingsPage from './pages/BookingsPage';
import OutreachPage from './pages/OutreachPage';
import TrainingPage from './pages/TrainingPage';
import EventsPage from './pages/EventsPage';
import ContactPage from './pages/ContactPage';
import RegistrationPage from './pages/RegistrationPage';
import CartPage from './pages/CartPage';

import ScrollToTop from './components/ScrollToTop';

import { CartProvider } from './context/CartContext';
import CartDrawer from './components/CartDrawer';

import { AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/store" element={<StorePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/partner" element={<PartnerPage />} />
        <Route path="/bookings" element={<BookingsPage />} />
        <Route path="/outreach" element={<OutreachPage />} />
        <Route path="/training" element={<TrainingPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <CartDrawer />
        <div className="bg-secondary min-h-screen text-white font-sans selection:bg-primary selection:text-secondary">
          <Navbar />
          <AnimatedRoutes />
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
