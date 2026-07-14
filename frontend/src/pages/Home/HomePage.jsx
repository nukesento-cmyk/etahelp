// src/pages/Home/HomePage.jsx
import React from 'react';
import { MetaTags } from '../../components/seo/MetaTags';
import HeroSection from './HeroSection';
import FeaturesSection from './FeaturesSection';
import HowItWorksSection from './HowItWorksSection';
import PricingSection from './PricingSection';
import TestimonialsSection from './TestimonialsSection';
import TrustedPartnersSection from './TrustedPartnersSection';
import CTASection from './CTASection';

const HomePage = () => {
  return (
    <>
      <MetaTags page="home" />
      
      <div className="min-h-screen">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <PricingSection />
        <TestimonialsSection />
        <TrustedPartnersSection />
        <CTASection />
      </div>
    </>
  );
};

export default HomePage; 