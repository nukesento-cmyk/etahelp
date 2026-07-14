// src/pages/Home/components/FeatureCard.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FeatureCard = ({ icon, title, description, color, gradient, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  const colorMap = {
    primary: 'text-primary-400',
    secondary: 'text-secondary-400',
    accent: 'text-accent-300',
  };

  const glowMap = {
    primary: 'shadow-primary-400/10',
    secondary: 'shadow-secondary-400/10',
    accent: 'shadow-accent-300/10',
  };

  return (
    <motion.div
      className="card-glass group cursor-pointer relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      {/* Glow Effect */}
      <div className={`
        absolute -inset-1 bg-gradient-to-r ${gradient} rounded-xl opacity-0 
        group-hover:opacity-10 transition-opacity duration-500 blur-xl
      `} />

      {/* Icon */}
      <div className={`
        w-14 h-14 rounded-lg flex items-center justify-center mb-4
        bg-gradient-to-br ${gradient} bg-opacity-10
        ${colorMap[color]}
        transition-transform duration-300 group-hover:scale-110
      `}>
        {icon}
      </div>

      {/* Content */}
      <h3 className="text-lg font-semibold text-text-primary mb-2">{title}</h3>
      <p className="text-text-secondary text-sm leading-relaxed">{description}</p>

      {/* Decorative Line */}
      <div className={`
        absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${gradient}
        scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left
      `} />

      {/* Index Badge */}
      <div className="absolute top-4 right-4 text-4xl font-bold text-white/5 select-none">
        {String(index + 1).padStart(2, '0')}
      </div>
    </motion.div>
  );
};

export default FeatureCard;