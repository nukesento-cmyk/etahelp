// src/components/sections/HowItWorksMobile.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const HowItWorksMobile = () => {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  // Steps data with colors
  const steps = [
    { 
      id: 0, 
      title: 'Discover', 
      icon: '🔍',
      color: '#3b82f6',
      gradient: 'from-blue-500 to-cyan-400',
      description: 'Find what you need instantly'
    },
    { 
      id: 1, 
      title: 'Connect', 
      icon: '🤝',
      color: '#8b5cf6',
      gradient: 'from-purple-500 to-pink-400',
      description: 'Build meaningful relationships'
    },
    { 
      id: 2, 
      title: 'Create', 
      icon: '✨',
      color: '#ec4899',
      gradient: 'from-pink-500 to-rose-400',
      description: 'Bring your ideas to life'
    },
    { 
      id: 3, 
      title: 'Grow', 
      icon: '🚀',
      color: '#10b981',
      gradient: 'from-emerald-500 to-teal-400',
      description: 'Scale your success'
    },
  ];

  // Update active step based on scroll
  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((value) => {
      const stepIndex = Math.min(
        Math.floor(value * steps.length),
        steps.length - 1
      );
      setActiveStep(stepIndex);
    });
    return () => unsubscribe();
  }, [scrollYProgress, steps.length]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen py-20 overflow-hidden"
    >
      {/* ANIMATED GRADIENT BACKGROUND */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 animate-gradient-shift"
          style={{
            background: `linear-gradient(135deg, 
              ${steps[activeStep].color}40 0%, 
              #1a1a2e 40%, 
              #16213e 70%, 
              ${steps[activeStep].color}20 100%
            )`,
            backgroundSize: '400% 400%',
          }}
        />
        
        {/* Floating Orbs */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-56 h-56 bg-purple-500/20 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* INTERACTIVE PARTICLE SYSTEM */}
      <ParticleBackground activeStep={activeStep} steps={steps} />

      {/* CONTENT */}
      <div className="relative z-10 container-custom px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            How It Works
          </h2>
          <p className="text-white/60 mt-2">Swipe to explore each step</p>
        </motion.div>

        {/* Step Cards with Parallax */}
        <div className="space-y-8">
          {steps.map((step, index) => {
            const isActive = index === activeStep;
            return (
              <motion.div
                key={step.id}
                className={`
                  relative p-6 rounded-3xl transition-all duration-500
                  ${isActive 
                    ? `bg-gradient-to-r ${step.gradient} scale-105 shadow-2xl` 
                    : 'bg-white/5 backdrop-blur-sm hover:bg-white/10'
                  }
                `}
                style={{
                  opacity: isActive ? 1 : 0.6,
                  transform: isActive ? 'scale(1.05)' : 'scale(1)',
                }}
              >
                {/* Glow effect for active step */}
                {isActive && (
                  <div className="absolute inset-0 rounded-3xl blur-2xl opacity-30 animate-pulse" 
                       style={{ background: step.color }} 
                  />
                )}

                <div className="relative flex items-center gap-4">
                  <div className={`
                    w-16 h-16 rounded-2xl flex items-center justify-center text-3xl
                    ${isActive 
                      ? 'bg-white/20 backdrop-blur-lg shadow-xl' 
                      : 'bg-white/10'
                    }
                  `}>
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className={`
                      text-xl font-bold transition-colors duration-300
                      ${isActive ? 'text-white' : 'text-white/80'}
                    `}>
                      {step.title}
                    </h3>
                    <p className={`
                      text-sm transition-colors duration-300
                      ${isActive ? 'text-white/90' : 'text-white/50'}
                    `}>
                      {step.description}
                    </p>
                  </div>
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                    ${isActive 
                      ? 'bg-white/20 backdrop-blur-lg text-white' 
                      : 'bg-white/5 text-white/30'
                    }
                  `}>
                    {index + 1}
                  </div>
                </div>

                {/* Progress indicator */}
                {isActive && (
                  <div className="mt-4 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full animate-progress" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Swipe Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-center mt-8 text-white/30"
        >
          <span className="text-2xl block">👆</span>
          <span className="text-sm">Swipe down to continue</span>
        </motion.div>
      </div>
    </section>
  );
};

// PARTICLE BACKGROUND COMPONENT
const ParticleBackground = ({ activeStep, steps }) => {
  const canvasRef = useRef(null);
  const particles = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;

    const resize = () => {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Create particles
    const numParticles = 50;
    particles.current = Array.from({ length: numParticles }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 4 + 2,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      color: steps[activeStep]?.color || '#3b82f6',
      opacity: Math.random() * 0.5 + 0.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.current.forEach((p) => {
        // Update position
        p.x += p.speedX;
        p.y += p.speedY;
        
        // Wrap around
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Draw particle with glow
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
        gradient.addColorStop(0, p.color);
        gradient.addColorStop(1, 'transparent');
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.current.length; i++) {
        for (let j = i + 1; j < particles.current.length; j++) {
          const dx = particles.current[i].x - particles.current[j].x;
          const dy = particles.current[i].y - particles.current[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(particles.current[i].x, particles.current[i].y);
            ctx.lineTo(particles.current[j].x, particles.current[j].y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - distance / 150)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [activeStep, steps]);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
};