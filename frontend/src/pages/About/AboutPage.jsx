// src/pages/About/AboutPage.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import AboutHero from './components/AboutHero';
import MissionSection from './components/MissionSection';
import ValuesSection from './components/ValuesSection';
import TeamSection from './components/TeamSection';
import StatsSection from './components/StatsSection';
import TimelineSection from './components/TimelineSection';
import CTASection from './components/CTASection';

const AboutPage = () => {
  return (
    <>
      <MetaTags page="about" />

      <div className="min-h-screen bg-background-primary">
        <AboutHero />
        <MissionSection />
        <ValuesSection />
        <StatsSection />
        <TimelineSection />
        <TeamSection />
        <CTASection />
      </div>
    </>
  );
};

export default AboutPage;