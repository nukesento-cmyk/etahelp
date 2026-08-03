// src/pages/Application/components/ProgressBar.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const ProgressBar = ({ currentStep, totalSteps }) => {
  const steps = [
    { id: 1, label: 'Package', group: 'early' },
    { id: 2, label: 'Personal', group: 'early' },
    { id: 3, label: 'Travel', group: 'early' },
    { id: 4, label: 'Accommodation', group: 'late' },
    { id: 5, label: 'Documents', group: 'late' },
    { id: 6, label: 'Review', group: 'late' },
  ];

  const progress = ((currentStep - 1) / (totalSteps - 1)) * 100;

  // Generate random crack lines for broken glass effect
  const generateCracks = () => {
    const cracks = [];
    const numCracks = 8 + Math.floor(Math.random() * 6);
    for (let i = 0; i < numCracks; i++) {
      const angle = Math.random() * 360;
      const length = 10 + Math.random() * 20;
      const x1 = 50 + (Math.random() - 0.5) * 70;
      const y1 = 50 + (Math.random() - 0.5) * 70;
      const x2 = x1 + Math.cos(angle) * length;
      const y2 = y1 + Math.sin(angle) * length;
      cracks.push({ x1, y1, x2, y2, width: 1 + Math.random() * 2 });
    }
    return cracks;
  };

  return (
    <div className="relative">
      {/* Progress Bar Background */}
      <div className="h-1 bg-glass-background rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
          style={{
            background: `linear-gradient(to right, #60a5fa, #346060 40%, #F5A623 ${currentStep >= 4 ? '40%' : '0%'}, #CE1126 ${currentStep >= 5 ? '70%' : '0%'}, #5A4A8A)`,
          }}
        />
      </div>

      {/* Step Dots */}
      <div className="flex justify-between mt-4 relative">
        {steps.slice(0, totalSteps).map((step) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;
          const isInactive = step.id > currentStep;
          const isLate = step.group === 'late';

          // Color mapping: early steps (1-3) use cool blue/teal, late steps (4-6) use warm amber/red
          const earlyColors = {
            completed: 'bg-gradient-to-br from-secondary-500 to-secondary-600 text-white shadow-lg shadow-secondary-500/30',
            active: 'bg-gradient-to-r from-primary-400 to-secondary-400 text-white shadow-glow-gold',
            inactive: 'glass border border-glass-background/50 text-text-secondary',
            label: isActive ? 'text-text-primary' : 'text-text-secondary',
          };

          const lateColors = {
            completed: 'bg-gradient-to-br from-eta-gold to-orange-500 text-white shadow-lg shadow-eta-gold/30',
            active: 'bg-gradient-to-r from-eta-gold to-eta-red text-white shadow-[0_0_20px_rgba(245,166,35,0.4)]',
            inactive: 'glass border border-glass-background/50 text-text-secondary',
            label: isActive ? 'text-eta-gold' : 'text-text-secondary',
          };

          const colors = isLate ? lateColors : earlyColors;

          return (
            <div key={step.id} className="flex flex-col items-center">
              <div className="relative">
                {/* Glass Ring - visible with enhanced opacity */}
                <div className={`
                  absolute inset-0 rounded-full
                  ${isCompleted ? 'opacity-100' : 'opacity-0'}
                  transition-opacity duration-500
                `}>
                  {/* Main glass ring with glow */}
                  <div className="w-10 h-10 rounded-full border-[3px] border-white/60 shadow-[0_0_30px_rgba(255,255,255,0.25),inset_0_0_20px_rgba(255,255,255,0.15)]" />

                  {/* Secondary glass ring for depth */}
                  <div className="absolute inset-[-4px] rounded-full border-2 border-white/20 shadow-[0_0_40px_rgba(255,255,255,0.1)]" />

                  {/* Broken glass effect for completed steps */}
                  {isCompleted && (
                    <svg
                      className="absolute inset-0 w-full h-full"
                      viewBox="0 0 100 100"
                      style={{ pointerEvents: 'none' }}
                    >
                      {/* Main cracks */}
                      {generateCracks().map((crack, i) => (
                        <motion.line
                          key={i}
                          x1={crack.x1}
                          y1={crack.y1}
                          x2={crack.x2}
                          y2={crack.y2}
                          stroke="rgba(255,255,255,0.8)"
                          strokeWidth={crack.width}
                          strokeLinecap="round"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{
                            duration: 0.5,
                            delay: i * 0.04,
                            ease: "easeOut"
                          }}
                        />
                      ))}

                      {/* Thinner secondary cracks */}
                      {generateCracks().slice(0, 4).map((crack, i) => (
                        <motion.line
                          key={`secondary-${i}`}
                          x1={crack.x1 - 5}
                          y1={crack.y1 - 5}
                          x2={crack.x2 + 5}
                          y2={crack.y2 + 5}
                          stroke="rgba(255,255,255,0.4)"
                          strokeWidth="0.5"
                          strokeLinecap="round"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{
                            duration: 0.3,
                            delay: 0.3 + i * 0.05,
                            ease: "easeOut"
                          }}
                        />
                      ))}

                      {/* Glass shard fragments with more visibility */}
                      {[...Array(6)].map((_, i) => {
                        const points = [
                          `${20 + Math.random() * 60},${15 + Math.random() * 30}`,
                          `${30 + Math.random() * 50},${25 + Math.random() * 20}`,
                          `${20 + Math.random() * 40},${40 + Math.random() * 30}`,
                        ].join(' ');
                        return (
                          <motion.polygon
                            key={`shard-${i}`}
                            points={points}
                            fill="rgba(255,255,255,0.15)"
                            stroke="rgba(255,255,255,0.3)"
                            strokeWidth="1"
                            initial={{ opacity: 0, scale: 0.3, rotate: 0 }}
                            animate={{ opacity: 1, scale: 1, rotate: Math.random() * 20 - 10 }}
                            transition={{ duration: 0.4, delay: 0.2 + i * 0.06 }}
                          />
                        );
                      })}

                      {/* Glowing shards for extra visibility */}
                      {[...Array(3)].map((_, i) => (
                        <motion.circle
                          key={`glow-${i}`}
                          cx={30 + Math.random() * 40}
                          cy={30 + Math.random() * 40}
                          r={2 + Math.random() * 3}
                          fill="rgba(255,255,255,0.5)"
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.4 + i * 0.08 }}
                        />
                      ))}
                    </svg>
                  )}
                </div>

                {/* Main circle */}
                <motion.div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold
                    transition-all duration-300 relative z-10
                    ${isCompleted ? colors.completed : ''}
                    ${isActive ? colors.active : ''}
                    ${isInactive ? colors.inactive : ''}
                  `}
                  animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  {isCompleted ? <Check className="w-5 h-5" /> : step.id}
                </motion.div>
              </div>

              {/* Step label — color-coded by group */}
              <span className={`
                text-xs mt-2 font-medium transition-colors duration-300
                ${colors.label}
                ${isLate && isActive ? 'text-eta-gold' : ''}
              `}>
                {step.label}
              </span>

              {/* Group divider — subtle vertical line between early and late steps */}
              {step.id === 3 && (
                <div className="absolute top-5 -right-4 w-px h-8 bg-glass-border/50" />
              )}
            </div>
          );
        })}
      </div>

      {/* Group labels */}
      <div className="flex justify-between mt-6 px-2">
        <span className="text-[10px] uppercase tracking-wider text-primary-400/60 font-semibold">
          Application
        </span>
        <span className="text-[10px] uppercase tracking-wider text-eta-gold/60 font-semibold">
          Details & Review
        </span>
      </div>
    </div>
  );
};

export default ProgressBar;