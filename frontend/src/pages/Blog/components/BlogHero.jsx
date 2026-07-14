// src/pages/Blog/components/BlogHero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../../components/common/Container';

const BlogHero = ({ title, subtitle }) => {
  return (
    <div className="relative py-16 md:py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-background-primary to-background-secondary" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-400/30 to-transparent" />
      </div>

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Decorative */}
          <div className="text-6xl mb-4">📚</div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-4">
            {title}
          </h1>
          
          <p className="text-lg text-text-secondary">
            {subtitle}
          </p>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-6 text-sm text-text-secondary">
            <div className="glass px-4 py-2 rounded-full border border-glass-border">
              <span className="font-semibold text-text-primary">50+</span> Articles
            </div>
            <div className="glass px-4 py-2 rounded-full border border-glass-border">
              <span className="font-semibold text-text-primary">10</span> Categories
            </div>
            <div className="glass px-4 py-2 rounded-full border border-glass-border">
              <span className="font-semibold text-text-primary">100k+</span> Readers
            </div>
          </div>
        </motion.div>
      </Container>
    </div>
  );
};

export default BlogHero;