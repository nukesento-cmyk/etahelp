// src/pages/FAQ/components/FAQHero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../../components/common/Container';

const FAQHero = () => {
  return (
    <div className="relative py-16 md:py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary-900/20 via-background-primary to-background-secondary" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary-400/30 to-transparent" />
      </div>

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="text-6xl mb-4">❓</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked
            <span className="gradient-text block">Questions</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Find answers to the most commonly asked questions about Kenya eTA applications.
          </p>

          {/* Quick Stats */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-6 text-sm text-text-secondary">
            <div className="glass px-4 py-2 rounded-full border border-glass-border">
              <span className="font-semibold text-text-primary">50+</span> Questions Answered
            </div>
            <div className="glass px-4 py-2 rounded-full border border-glass-border">
              <span className="font-semibold text-text-primary">8</span> Categories
            </div>
            <div className="glass px-4 py-2 rounded-full border border-glass-border">
              <span className="font-semibold text-text-primary">24/7</span> Support Available
            </div>
          </div>
        </motion.div>
      </Container>
    </div>
  );
};

export default FAQHero;