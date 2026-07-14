// src/pages/FAQ/components/FAQCategories.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { 
  HelpCircle, 
  FileText, 
  Plane, 
  CreditCard, 
  Clock, 
  Users, 
  Building,
  Globe
} from 'lucide-react';

const FAQCategories = ({ categories, selectedCategory, onCategoryChange }) => {
  const iconMap = {
    'all': <HelpCircle className="w-4 h-4" />,
    'general': <Globe className="w-4 h-4" />,
    'application': <FileText className="w-4 h-4" />,
    'requirements': <FileText className="w-4 h-4" />,
    'payment': <CreditCard className="w-4 h-4" />,
    'processing': <Clock className="w-4 h-4" />,
    'travel': <Plane className="w-4 h-4" />,
    'partners': <Building className="w-4 h-4" />,
    'technical': <Users className="w-4 h-4" />,
  };

  const labelMap = {
    'all': 'All Questions',
    'general': 'General',
    'application': 'Application Process',
    'requirements': 'Requirements',
    'payment': 'Payment',
    'processing': 'Processing',
    'travel': 'Travel',
    'partners': 'Partners',
    'technical': 'Technical',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="mb-8"
    >
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
              transition-all duration-300
              ${selectedCategory === category
                ? 'glass border-primary-400/50 text-primary-400 shadow-glow-gold'
                : 'glass border-glass-border text-text-secondary hover:text-text-primary hover:border-glass-border/50'
              }
            `}
          >
            {iconMap[category] || <HelpCircle className="w-4 h-4" />}
            {labelMap[category] || category}
          </button>
        ))}
      </div>
    </motion.div>
  );
};

export default FAQCategories;