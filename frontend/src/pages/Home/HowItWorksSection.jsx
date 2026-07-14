// src/pages/Home/HowItWorksSection.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, FileText, CreditCard, Clock, Mail } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { Link } from 'react-router-dom';

const HowItWorksSection = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Complete Application',
      description: 'Fill in your personal and travel details. Upload required documents.',
      color: 'amber',
      details: [
        'Personal information',
        'Passport details',
        'Travel itinerary',
        'Document uploads',
      ],
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: 'Make Payment',
      description: 'Pay securely with credit card or M-Pesa mobile money.',
      color: 'orange',
      details: [
        'Secure Stripe payments',
        'M-Pesa integration',
        'Multiple currencies',
        'Instant confirmation',
      ],
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Processing',
      description: 'We verify and submit your application to authorities.',
      color: 'yellow',
      details: [
        'Document verification',
        'Application review',
        'Status updates',
        '24-72 hours processing',
      ],
    },
    {
      icon: <Mail className="w-8 h-8" />,
      title: 'Receive eTA',
      description: 'Your approved eTA is sent directly to your email.',
      color: 'amber',
      details: [
        'eTA delivered via email',
        'Printable document',
        'Travel ready',
        '24/7 support',
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Savannah Background Image from Unsplash */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Dark Overlay for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/85" />
        
        {/* Warm Savannah Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-amber-900/40 via-transparent to-amber-900/20" />
        
        {/* Radial Gradient for focus */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-80 h-80 bg-orange-400/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-300/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, delay: 3 }}
        />
        
        {/* Floating Safari Elements */}
        <motion.div
          className="absolute top-1/4 right-20 text-5xl opacity-10"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
        >
          🌿
        </motion.div>
        <motion.div
          className="absolute bottom-1/3 left-20 text-4xl opacity-10"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        >
          🌳
        </motion.div>
        <motion.div
          className="absolute top-1/2 right-1/3 text-3xl opacity-10"
          animate={{ x: [0, -20, 0] }}
          transition={{ duration: 9, repeat: Infinity, delay: 2 }}
        >
          🦒
        </motion.div>
        <motion.div
          className="absolute bottom-1/4 left-1/3 text-4xl opacity-10"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: 1.5 }}
        >
          ☀️
        </motion.div>
        <motion.div
          className="absolute top-1/3 left-1/4 text-3xl opacity-8"
          animate={{ x: [0, 15, 0] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2.5 }}
        >
          🦁
        </motion.div>
      </div>

      <Container className="relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/20 rounded-full px-4 py-2 mb-4 backdrop-blur-sm">
            <span className="text-amber-300 font-medium text-sm uppercase tracking-wider">How It Works</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4 text-white">
            Get Your Kenya eTA in
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
              4 Simple Steps
            </span>
          </h2>
          <p className="text-amber-200/80 text-lg">
            Our streamlined process makes applying for your eTA quick and easy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Steps List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`
                  glass rounded-xl p-6 cursor-pointer transition-all duration-300
                  ${activeStep === index ? 'border-amber-400/30 shadow-glow-gold bg-white/10' : 'border-white/10 bg-white/5'}
                  hover:border-amber-400/20 hover:bg-white/10
                `}
                onClick={() => setActiveStep(index)}
              >
                <div className="flex items-start gap-4">
                  {/* Step Number */}
                  <div className={`
                    w-12 h-12 rounded-lg flex items-center justify-center shrink-0
                    ${activeStep === index 
                      ? 'bg-gradient-to-br from-amber-400/20 to-orange-500/20 text-amber-400 border border-amber-400/30' 
                      : 'bg-white/5 text-amber-200/50 border border-white/10'
                    }
                    transition-all duration-300
                  `}>
                    {activeStep === index ? (
                      <Check className="w-6 h-6" />
                    ) : (
                      <span className="text-lg font-bold">{String(index + 1).padStart(2, '0')}</span>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <div className={`
                        ${activeStep === index ? 'text-amber-400' : 'text-amber-200/50'}
                        transition-colors duration-300
                      `}>
                        {step.icon}
                      </div>
                      <h3 className={`font-semibold ${activeStep === index ? 'text-white' : 'text-amber-200/70'}`}>
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-amber-200/60 text-sm mt-1">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Step Details Card */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="glass rounded-2xl p-8 border border-white/10 sticky top-24 bg-white/10 backdrop-blur-xl"
          >
            <div className={`
              w-16 h-16 rounded-xl flex items-center justify-center mb-6
              bg-gradient-to-br from-amber-400/20 to-orange-500/20
              text-amber-400 border border-amber-400/20
            `}>
              {steps[activeStep].icon}
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">
              Step {activeStep + 1}: {steps[activeStep].title}
            </h3>
            <p className="text-amber-200/70 mb-6">
              {steps[activeStep].description}
            </p>

            <div className="space-y-3 mb-8">
              {steps[activeStep].details.map((detail, index) => (
                <div key={index} className="flex items-center gap-3 text-amber-200/70">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-sm">{detail}</span>
                </div>
              ))}
            </div>

            <Link to="/apply">
              <Button 
                variant="primary" 
                size="lg" 
                fullWidth
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg shadow-amber-500/30"
              >
                Start Your Application
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default HowItWorksSection;