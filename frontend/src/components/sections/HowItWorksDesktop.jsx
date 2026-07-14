// src/components/sections/HowItWorksDesktop.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export const HowItWorksDesktop = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  
  // Mouse tracking for interactive background
  useEffect(() => {
    const handleMouseMove = (e) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const steps = [
    { 
      id: 0, 
      title: 'Discover', 
      icon: '🔍',
      color: '#3b82f6',
      gradient: 'from-blue-500 via-blue-400 to-cyan-400',
      description: 'Explore our curated collections',
      features: ['Smart Search', 'AI Recommendations', 'Real-time Updates']
    },
    { 
      id: 1, 
      title: 'Connect', 
      icon: '🤝',
      color: '#8b5cf6',
      gradient: 'from-purple-500 via-purple-400 to-pink-400',
      description: 'Build your professional network',
      features: ['Video Calls', 'Team Collaboration', 'Instant Messaging']
    },
    { 
      id: 2, 
      title: 'Create', 
      icon: '✨',
      color: '#ec4899',
      gradient: 'from-pink-500 via-pink-400 to-rose-400',
      description: 'Bring your vision to life',
      features: ['Drag & Drop', 'Templates', 'Version Control']
    },
    { 
      id: 3, 
      title: 'Grow', 
      icon: '🚀',
      color: '#10b981',
      gradient: 'from-emerald-500 via-emerald-400 to-teal-400',
      description: 'Scale your impact globally',
      features: ['Analytics', 'Automation', 'Integrations']
    },
  ];

  // Mouse-reactive background
  const backgroundX = useSpring(useTransform(
    useMotionValue(mousePosition.x),
    [0, 1],
    [-50, 50]
  ), { damping: 30 });

  const backgroundY = useSpring(useTransform(
    useMotionValue(mousePosition.y),
    [0, 1],
    [-50, 50]
  ), { damping: 30 });

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen py-20 overflow-hidden"
    >
      {/* INTERACTIVE 3D BACKGROUND */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div 
          className="absolute inset-0 transition-all duration-1000"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, 
              ${steps[activeStep].color}40 0%, 
              #0a0a0f 50%, 
              #1a1a2e 100%
            )`,
          }}
        />

        {/* Moving gradient orbs */}
        <motion.div
          style={{ x: backgroundX, y: backgroundY }}
          className="absolute top-20 left-20 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: steps[activeStep].color }}
        />
        <motion.div
          style={{ 
            x: useTransform(backgroundX, v => -v * 0.5),
            y: useTransform(backgroundY, v => -v * 0.5),
          }}
          className="absolute bottom-20 right-20 w-80 h-80 rounded-full blur-3xl opacity-20"
          style={{ background: steps[(activeStep + 1) % steps.length].color }}
        />

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* 3D FLOATING CARDS */}
      <div className="relative z-10 container-custom px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            How It Works
          </h2>
          <p className="text-white/50 mt-3 text-lg">
            A seamless journey from start to success
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const isActive = index === activeStep;
            return (
              <motion.div
                key={step.id}
                className={`
                  relative group cursor-pointer
                  transition-all duration-500
                  ${isActive ? 'scale-105' : 'hover:scale-102'}
                `}
                onHoverStart={() => setActiveStep(index)}
                onClick={() => setActiveStep(index)}
              >
                <div className={`
                  relative p-6 rounded-2xl h-full
                  transition-all duration-500
                  ${isActive 
                    ? `bg-gradient-to-br ${step.gradient} shadow-2xl` 
                    : 'bg-white/5 hover:bg-white/10 backdrop-blur-sm'
                  }
                  border border-white/10
                `}>
                  {/* Glow effect */}
                  {isActive && (
                    <div 
                      className="absolute inset-0 rounded-2xl blur-2xl opacity-30 animate-pulse"
                      style={{ background: step.color }}
                    />
                  )}

                  {/* Number badge */}
                  <div className={`
                    absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                    ${isActive 
                      ? 'bg-white/20 text-white' 
                      : 'bg-white/5 text-white/30'
                    }
                  `}>
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className={`
                    w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4
                    ${isActive 
                      ? 'bg-white/20 backdrop-blur-lg shadow-xl' 
                      : 'bg-white/5 group-hover:bg-white/10'
                    }
                    transition-all duration-300
                  `}>
                    {step.icon}
                  </div>

                  {/* Content */}
                  <h3 className={`
                    text-xl font-bold mb-2 transition-colors duration-300
                    ${isActive ? 'text-white' : 'text-white/80 group-hover:text-white'}
                  `}>
                    {step.title}
                  </h3>
                  
                  <p className={`
                    text-sm transition-colors duration-300 mb-4
                    ${isActive ? 'text-white/80' : 'text-white/40'}
                  `}>
                    {step.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {step.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={false}
                        animate={{
                          opacity: isActive ? 1 : 0.5,
                          x: isActive ? 0 : -5,
                        }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-2 text-sm text-white/60"
                      >
                        <span className="text-xs">✦</span>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Connection line */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2">
                      <div className={`
                        w-6 h-0.5 transition-all duration-500
                        ${isActive ? 'bg-white/30' : 'bg-white/10'}
                      `} />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive timeline */}
        <div className="mt-12 flex items-center justify-center gap-4">
          {steps.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveStep(index)}
              className={`
                group relative h-2 rounded-full transition-all duration-300
                ${index === activeStep ? 'w-16' : 'w-8 hover:w-12'}
              `}
              style={{
                background: index === activeStep 
                  ? `linear-gradient(90deg, ${steps[index].color}, ${steps[(index + 1) % steps.length].color})`
                  : 'rgba(255,255,255,0.1)',
              }}
            >
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-white/30 opacity-0 group-hover:opacity-100 transition-opacity">
                {steps[index].title}
              </span>
            </button>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 grid grid-cols-3 gap-4 max-w-3xl mx-auto"
        >
          <div className="text-center p-4 bg-white/5 rounded-xl backdrop-blur-sm">
            <div className="text-2xl font-bold text-white">10K+</div>
            <div className="text-sm text-white/40">Active Users</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-xl backdrop-blur-sm">
            <div className="text-2xl font-bold text-white">4.9★</div>
            <div className="text-sm text-white/40">Average Rating</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-xl backdrop-blur-sm">
            <div className="text-2xl font-bold text-white">98%</div>
            <div className="text-sm text-white/40">Satisfaction</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};