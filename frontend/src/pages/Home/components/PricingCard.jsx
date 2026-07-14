// src/pages/Home/components/PricingCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, Star } from 'lucide-react';
import { Button } from '../../../components/common/Button';

const PricingCard = ({ 
  name, 
  price, 
  description, 
  features, 
  popular, 
  icon, 
  color, 
  ctaText, 
  badge,
  index 
}) => {
  const colorMap = {
    primary: 'border-primary-400/20',
    secondary: 'border-secondary-400/20',
    accent: 'border-accent-300/20',
  };

  const gradientMap = {
    primary: 'from-primary-400 to-orange-500',
    secondary: 'from-secondary-400 to-green-600',
    accent: 'from-accent-300 to-blue-500',
  };

  return (
    <motion.div
      className={`
        glass rounded-2xl p-8 relative transition-all duration-300
        ${popular ? 'border-2 border-primary-400/50 shadow-glow-gold scale-[1.02]' : 'border border-glass-border'}
        hover:scale-[1.02] hover:shadow-xl
      `}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      {/* Popular Badge */}
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-400 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg">
          <Star className="w-4 h-4 fill-white" />
          {badge || 'Most Popular'}
        </div>
      )}

      {/* Urgent Badge */}
      {badge === 'Urgent' && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg animate-pulse-slow">
          ⚡ {badge}
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-6">
        <div className={`
          w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4
          bg-gradient-to-br ${gradientMap[color]} bg-opacity-10
          text-${color === 'primary' ? 'primary' : color === 'secondary' ? 'secondary' : 'accent'}-400
        `}>
          {icon}
        </div>
        <h3 className="text-xl font-bold text-text-primary">{name}</h3>
        <p className="text-text-secondary text-sm mt-1">{description}</p>
      </div>

      {/* Price */}
      <div className="text-center mb-6">
        <div className="text-4xl font-bold text-text-primary">
          ${price}
          <span className="text-base font-normal text-text-secondary"> /application</span>
        </div>
      </div>

      {/* Features */}
      <div className="space-y-3 mb-8">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-start gap-3 text-sm">
            <Check className={`
              w-5 h-5 shrink-0 mt-0.5
              ${popular ? 'text-secondary-400' : 'text-text-secondary'}
            `} />
            <span className={popular ? 'text-text-primary' : 'text-text-secondary'}>
              {feature}
            </span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <Link to="/apply">
        <Button
          variant={popular ? 'primary' : 'secondary'}
          size="lg"
          fullWidth
          className={popular ? 'animate-pulse-slow' : ''}
        >
          {ctaText}
        </Button>
      </Link>

      {/* Decorative Elements */}
      {popular && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-400/5 to-secondary-400/5 pointer-events-none" />
      )}
    </motion.div>
  );
};

export default PricingCard;