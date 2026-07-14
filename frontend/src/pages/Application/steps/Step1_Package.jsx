// src/pages/Application/steps/Step1_Package.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Shield, Clock, Users, Headphones, FileCheck } from 'lucide-react';

const Step1_Package = ({ formData, updateFormData }) => {
  const packages = [
    {
      id: 'guided',
      name: 'Guided',
      price: '$29',
      description: 'Basic application assistance for independent travelers',
      features: [
        'Standard processing (72 hours)',
        'Email support',
        'Application tracking',
        'Document checklist',
      ],
      icon: <FileCheck className="w-8 h-8" />,
      color: 'primary',
    },
    {
      id: 'done_for_you',
      name: 'Done For You',
      price: '$79',
      description: 'Full-service assistance with priority processing',
      features: [
        'Express processing (48 hours)',
        'Priority email support',
        'Document verification',
        'Application review',
        'Form filling assistance',
        'Photo validation',
      ],
      icon: <Shield className="w-8 h-8" />,
      color: 'secondary',
      popular: true,
    },
    {
      id: 'expedited',
      name: 'Expedited',
      price: '$129',
      description: 'Urgent processing for last-minute travelers',
      features: [
        '24-hour processing',
        'Phone support',
        'Document review & verification',
        'Guaranteed approval assistance',
        'Refund if not approved',
        'Dedicated agent',
      ],
      icon: <Zap className="w-8 h-8" />,
      color: 'accent',
    },
  ];

  const [selectedPackage, setSelectedPackage] = useState(formData.package || 'done_for_you');

  const handleSelect = (packageId) => {
    setSelectedPackage(packageId);
    updateFormData({ package: packageId });
  };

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
        duration: 0.4,
      },
    },
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-text-primary">Choose Your Package</h2>
        <p className="text-text-secondary mt-2">
          Select the service that best fits your travel needs
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {packages.map((pkg) => {
          const isSelected = selectedPackage === pkg.id;

          return (
            <motion.div
              key={pkg.id}
              variants={itemVariants}
              className={`
                glass rounded-xl p-6 cursor-pointer transition-all duration-300
                ${isSelected ? 'border-2 border-primary-400/50 shadow-glow-gold' : 'border border-glass-border'}
                hover:scale-[1.02] hover:shadow-xl
              `}
              onClick={() => handleSelect(pkg.id)}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-400 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                  🌟 Most Popular
                </div>
              )}

              <div className="text-center mb-4">
                <div className={`
                  w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-3
                  ${isSelected ? `bg-${pkg.color}-400/20 text-${pkg.color}-400` : 'text-text-secondary'}
                `}>
                  {pkg.icon}
                </div>
                <h3 className="text-xl font-bold text-text-primary">{pkg.name}</h3>
                <div className="text-3xl font-bold gradient-text mt-2">{pkg.price}</div>
                <p className="text-text-secondary text-sm mt-2">{pkg.description}</p>
              </div>

              <div className="space-y-2 mb-6">
                {pkg.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm">
                    <Check className={`w-4 h-4 mt-0.5 ${isSelected ? 'text-secondary-400' : 'text-text-secondary'}`} />
                    <span className={isSelected ? 'text-text-primary' : 'text-text-secondary'}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className={`
                w-4 h-4 rounded-full border-2 mx-auto transition-all duration-300
                ${isSelected ? 'border-primary-400 bg-primary-400' : 'border-glass-border'}
              `} />
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-8 p-4 glass rounded-lg border border-glass-border bg-glass-background">
        <p className="text-sm text-text-secondary text-center">
          💡 All packages include free application tracking and 24/7 support
        </p>
      </div>
    </div>
  );
};

export default Step1_Package;