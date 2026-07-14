// src/components/sections/HowItWorks.jsx
import React from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { HowItWorksMobile } from './HowItWorksMobile';
import { HowItWorksTablet } from './HowItWorksTablet';
import { HowItWorksDesktop } from './HowItWorksDesktop';
import { motion } from 'framer-motion';

export const HowItWorks = () => {
  const isMobile = useMediaQuery('(max-width: 640px)');
  const isTablet = useMediaQuery('(min-width: 641px) and (max-width: 1024px)');
  const isDesktop = useMediaQuery('(min-width: 1025px)');

  // Device-specific background variations
  const backgrounds = {
    mobile: {
      className: 'bg-gradient-to-b from-purple-900/50 via-gray-900 to-gray-800',
      gradient: true,
      particles: true,
    },
    tablet: {
      className: 'bg-gradient-to-br from-indigo-900/30 via-gray-900 to-gray-800',
      gradient: true,
      particles: false,
    },
    desktop: {
      className: 'bg-gradient-to-b from-gray-900 to-gray-800',
      gradient: true,
      particles: false,
    },
  };

  const currentBg = isMobile ? backgrounds.mobile : isTablet ? backgrounds.tablet : backgrounds.desktop;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`relative ${currentBg.className}`}
    >
      {/* Shared decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      {/* Device-specific implementation */}
      {isMobile && <HowItWorksMobile />}
      {isTablet && <HowItWorksTablet />}
      {isDesktop && <HowItWorksDesktop />}
    </motion.div>
  );
};