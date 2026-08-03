// src/pages/Application/steps/Step1_Package.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Shield, Clock, Users, Headphones, FileCheck, Star } from 'lucide-react';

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
      recommended: true,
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
        <div className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-400/10 border border-secondary-400/20">
          <Star className="w-4 h-4 text-secondary-400 fill-secondary-400" />
          <span className="text-sm font-medium text-secondary-400">
            Most travelers choose <strong className="text-secondary-300">Done For You — $79</strong>
          </span>
        </div>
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
                relative glass rounded-xl p-6 cursor-pointer transition-all duration-300
                ${isSelected
                  ? 'border-2 border-secondary-400/60 shadow-[0_0_40px_rgba(52,96,96,0.3),0_0_80px_rgba(52,96,96,0.1)] scale-[1.03]'
                  : 'border border-glass-border hover:border-glass-border/60'
                }
                hover:scale-[1.02] hover:shadow-xl
              `}
              onClick={() => handleSelect(pkg.id)}
            >
              {/* Selected glow border */}
              {isSelected && (
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-secondary-400/5 via-transparent to-secondary-400/5 pointer-events-none" />
              )}

              {/* Recommended badge */}
              {pkg.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-secondary-400 to-secondary-600 text-white px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-secondary-400/30">
                  <Star className="w-3 h-3 fill-white" />
                  Recommended
                </div>
              )}

              {/* Popular badge (non-recommended) */}
              {pkg.popular && !pkg.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-400 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                  🌟 Most Popular
                </div>
              )}

              <div className="text-center mb-4">
                <div className={`
                  w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-3 transition-all duration-300
                  ${isSelected
                    ? `bg-secondary-400/20 text-secondary-400 shadow-lg shadow-secondary-400/20`
                    : 'text-text-secondary'
                  }
                `}>
                  {pkg.icon}
                </div>
                <h3 className="text-xl font-bold text-text-primary">{pkg.name}</h3>
                <div className={`text-3xl font-bold mt-2 transition-colors duration-300 ${isSelected ? 'text-secondary-400' : 'gradient-text'}`}>
                  {pkg.price}
                </div>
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

              {/* Selected indicator — prominent radio */}
              <div className="flex items-center justify-center pt-2">
                <div className={`
                  flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300
                  ${isSelected
                    ? 'bg-secondary-400/15 text-secondary-400 border border-secondary-400/30'
                    : 'bg-transparent text-text-secondary border border-transparent'
                  }
                `}>
                  {isSelected ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Selected
                    </>
                  ) : (
                    'Select package'
                  )}
                </div>
              </div>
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