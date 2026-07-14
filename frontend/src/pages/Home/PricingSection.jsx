// src/pages/Home/PricingSection.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, Zap, Clock, Shield, Headphones, FileCheck } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import PricingCard from './components/PricingCard';

const PricingSection = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const packages = [
    {
      name: 'Guided',
      price: 29,
      description: 'Basic application assistance for independent travelers',
      features: [
        'Standard processing (72 hours)',
        'Email support',
        'Application tracking',
        'Document checklist',
        'Step-by-step guidance',
      ],
      popular: false,
      icon: <FileCheck className="w-8 h-8" />,
      color: 'primary',
      ctaText: 'Choose Package',
    },
    {
      name: 'Done For You',
      price: 79,
      description: 'Full-service assistance with priority processing',
      features: [
        'Express processing (48 hours)',
        'Priority email support',
        'Document verification',
        'Application review',
        'Form filling assistance',
        'Photo validation',
      ],
      popular: true,
      icon: <Shield className="w-8 h-8" />,
      color: 'secondary',
      ctaText: 'Choose Package',
      badge: 'Most Popular',
    },
    {
      name: 'Expedited',
      price: 129,
      description: 'Urgent processing for last-minute travelers',
      features: [
        '24-hour processing',
        'Phone support',
        'Document review & verification',
        'Guaranteed approval assistance',
        'Refund if not approved',
        'Dedicated agent',
        'Priority queue',
      ],
      popular: false,
      icon: <Zap className="w-8 h-8" />,
      color: 'accent',
      ctaText: 'Choose Package',
      badge: 'Urgent',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-secondary-400/30 to-transparent" />
      </div>

      <Container>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">Pricing</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Choose Your
            <span className="gradient-text block">Perfect Package</span>
          </h2>
          <p className="text-text-secondary text-lg">
            Select the service that best fits your travel needs and budget.
          </p>
        </motion.div>

        {/* Pricing Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {packages.map((pkg, index) => (
            <motion.div key={index} variants={containerVariants}>
              <PricingCard {...pkg} index={index} />
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-text-secondary">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-secondary-400" />
              <span>Secure Payments</span>
            </div>
            <div className="w-px h-4 bg-glass-border hidden sm:block" />
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-secondary-400" />
              <span>Money-Back Guarantee</span>
            </div>
            <div className="w-px h-4 bg-glass-border hidden sm:block" />
            <div className="flex items-center gap-2">
              <Headphones className="w-4 h-4 text-secondary-400" />
              <span>24/7 Support</span>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default PricingSection;