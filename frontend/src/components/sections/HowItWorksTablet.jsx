// src/components/sections/HowItWorksTablet.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const HowItWorksTablet = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { 
      id: 0, 
      title: 'Discover', 
      icon: '🔍',
      color: '#3b82f6',
      gradient: 'from-blue-500 to-cyan-400',
      detail: 'Explore our vast collection of resources',
      stats: '10k+ resources',
      image: '/images/discover.svg'
    },
    { 
      id: 1, 
      title: 'Connect', 
      icon: '🤝',
      color: '#8b5cf6',
      gradient: 'from-purple-500 to-pink-400',
      detail: 'Network with like-minded professionals',
      stats: '5k+ connections',
      image: '/images/connect.svg'
    },
    { 
      id: 2, 
      title: 'Create', 
      icon: '✨',
      color: '#ec4899',
      gradient: 'from-pink-500 to-rose-400',
      detail: 'Build amazing projects together',
      stats: '1k+ projects',
      image: '/images/create.svg'
    },
    { 
      id: 3, 
      title: 'Grow', 
      icon: '🚀',
      color: '#10b981',
      gradient: 'from-emerald-500 to-teal-400',
      detail: 'Scale your impact and reach',
      stats: '100% growth',
      image: '/images/grow.svg'
    },
  ];

  return (
    <section className="relative min-h-screen py-20 overflow-hidden md:flex md:items-center">
      {/* SPLIT BACKGROUND */}
      <div className="absolute inset-0 flex">
        {/* Left side - Animated gradient */}
        <div 
          className="w-1/2 transition-all duration-700"
          style={{
            background: `linear-gradient(180deg, 
              ${steps[activeStep].color}40 0%, 
              #1a1a2e 100%
            )`,
          }}
        >
          <div className="absolute inset-0">
            {/* Animated shapes */}
            <svg className="absolute inset-0 w-full h-full opacity-10">
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={steps[activeStep].color} />
                  <stop offset="100%" stopColor="#1a1a2e" />
                </linearGradient>
              </defs>
              <circle cx="30%" cy="40%" r="200" fill="url(#grad)" className="animate-float" />
              <circle cx="70%" cy="60%" r="150" fill="url(#grad)" className="animate-float-delayed" />
            </svg>
          </div>
        </div>
        
        {/* Right side - Dark */}
        <div className="w-1/2 bg-gradient-to-b from-gray-900 to-gray-800" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 container-custom px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Step Details */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="text-5xl">{steps[activeStep].icon}</span>
              <h2 className="text-4xl font-bold text-white">
                {steps[activeStep].title}
              </h2>
            </div>
            
            <p className="text-xl text-white/70 leading-relaxed">
              {steps[activeStep].detail}
            </p>
            
            <div className="flex items-center gap-4">
              <div className={`
                px-4 py-2 rounded-full text-sm font-medium
                bg-gradient-to-r ${steps[activeStep].gradient}
                text-white shadow-lg
              `}>
                {steps[activeStep].stats}
              </div>
              <span className="text-white/30">→ Active users</span>
            </div>

            {/* Progress dots */}
            <div className="flex gap-2 mt-8">
              {steps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`
                    h-2 rounded-full transition-all duration-300
                    ${index === activeStep 
                      ? `w-12 bg-gradient-to-r ${steps[index].gradient}` 
                      : 'w-2 bg-white/20 hover:bg-white/40'
                    }
                  `}
                />
              ))}
            </div>
          </motion.div>

          {/* Right Column - Visual */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            {/* Glowing orb */}
            <div 
              className="absolute inset-0 blur-3xl opacity-30 animate-pulse"
              style={{ background: steps[activeStep].color }}
            />
            
            {/* Visual representation */}
            <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
              {/* Stats card */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-white">10k+</div>
                  <div className="text-sm text-white/50">Users</div>
                </div>
                <div className="bg-white/5 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-white">4.9★</div>
                  <div className="text-sm text-white/50">Rating</div>
                </div>
                <div className="bg-white/5 rounded-xl p-4 text-center col-span-2">
                  <div className="text-2xl font-bold text-white">98%</div>
                  <div className="text-sm text-white/50">Satisfaction</div>
                </div>
              </div>

              {/* Animated progress bar */}
              <div className="mt-6 h-2 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${((activeStep + 1) / steps.length) * 100}%`,
                    background: `linear-gradient(90deg, ${steps[activeStep].color}, ${steps[(activeStep + 1) % steps.length]?.color || steps[activeStep].color})`,
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};