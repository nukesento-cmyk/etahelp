// src/pages/Home/FeaturesSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Shield, 
  Smartphone, 
  Globe, 
  FileText, 
  Users,
  Clock,
  CreditCard
} from 'lucide-react';
import { Container } from '../../components/common/Container';
import FeatureCard from './components/FeatureCard';

const FeaturesSection = () => {
  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Fast Processing',
      description: 'Get your eTA in 24-72 hours with expedited options available for urgent travel.',
      color: 'primary',
      gradient: 'from-primary-400 to-orange-500',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Secure Payments',
      description: 'Bank-level security with Stripe & M-Pesa integration. PCI compliant.',
      color: 'secondary',
      gradient: 'from-secondary-400 to-green-600',
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: 'Simple Application',
      description: 'Complete your application in 15 minutes. Upload documents online.',
      color: 'accent',
      gradient: 'from-accent-300 to-blue-500',
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Global Support',
      description: '24/7 customer service with multi-language support for travelers worldwide.',
      color: 'primary',
      gradient: 'from-primary-400 to-orange-500',
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: '100% Digital',
      description: 'No paperwork needed. Receive your approved eTA directly via email.',
      color: 'secondary',
      gradient: 'from-secondary-400 to-green-600',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Trusted Partner',
      description: 'Authorized eTA assistance service with 10,000+ satisfied travelers.',
      color: 'accent',
      gradient: 'from-accent-300 to-blue-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary-400/30 to-transparent" />
      </div>

      <Container>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">Why Choose eTAhelp</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Your Trusted Kenya eTA
            <span className="gradient-text block">Application Partner</span>
          </h2>
          <p className="text-text-secondary text-lg">
            We make the eTA application process simple, secure, and stress-free.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <FeatureCard {...feature} index={index} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default FeaturesSection;