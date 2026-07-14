// src/pages/Partner/components/PartnerStats.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { IconTrendingUp, IconTrendingDown } from '../../../components/icons';

const PartnerStats = ({ title, value, change, icon, color }) => {
  const colorClasses = {
    primary: 'bg-primary-400/10 text-primary-400',
    secondary: 'bg-secondary-400/10 text-secondary-400',
    accent: 'bg-accent-300/10 text-accent-300',
    success: 'bg-secondary-400/10 text-secondary-400',
    warning: 'bg-yellow-400/10 text-yellow-400',
  };

  const isPositive = change?.startsWith('+');

  return (
    <div className="glass rounded-xl p-5 border border-glass-border hover:border-glass-border/50 transition-all duration-300">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-text-secondary">{title}</p>
          <h3 className="text-2xl font-bold text-text-primary mt-1">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
      {change && (
        <div className="flex items-center gap-2 mt-3">
          <span className={`text-xs flex items-center gap-1 ${
            isPositive ? 'text-secondary-400' : 'text-red-400'
          }`}>
            {isPositive ? <IconTrendingUp className="w-3 h-3" /> : <IconTrendingDown className="w-3 h-3" />}
            {change}
          </span>
          <span className="text-xs text-text-secondary">vs last month</span>
        </div>
      )}
    </div>
  );
};

export default PartnerStats;