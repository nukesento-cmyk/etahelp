// src/pages/Home/components/PartnerLogo.jsx
import React from 'react';
import { motion } from 'framer-motion';

const PartnerLogo = ({ name, icon: IconComponent, iconColor, bgColor, url, index }) => {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="flex flex-col items-center gap-3 group"
    >
      <div className={`
        w-20 h-20 rounded-full flex items-center justify-center
        backdrop-blur-sm border border-white/10
        transition-all duration-300 group-hover:shadow-lg
        ${bgColor}
      `}>
        <IconComponent 
          size={32} 
          className={`${iconColor} transition-transform duration-300 group-hover:scale-110`}
        />
      </div>
      <span className="text-xs text-white/70 text-center transition-colors duration-300 group-hover:text-white/90 max-w-[80px]">
        {name}
      </span>
    </motion.a>
  );
};

export default PartnerLogo;