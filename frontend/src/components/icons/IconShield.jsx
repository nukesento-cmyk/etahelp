// src/components/icons/IconShield.jsx
import React from 'react';
import IconBase from './IconBase';

const IconShield = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </IconBase>
  );
};

export default IconShield;