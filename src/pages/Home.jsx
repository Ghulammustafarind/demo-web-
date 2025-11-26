import React from 'react';
import Hero from '../components/Hero';
import MissionSection from '../components/MissionSection';
import AboutSection from '../components/AboutSection';
import ResourcesSection from '../components/ResourcesSection';
import PartnerSection from '../components/PartnerSection';
import EventsSection from '../components/EventsSection';

import ActivateForm from '../components/ActivateForm';

const Home = () => {
    return (
        <div className="overflow-hidden">
            <Hero />
            <AboutSection />
            <MissionSection />
            <ActivateForm />
            <ResourcesSection />
            <PartnerSection />
            <EventsSection />
        </div>
    );
};

export default Home;
