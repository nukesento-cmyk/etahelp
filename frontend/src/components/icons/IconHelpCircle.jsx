// src/components/icons/IconHelpCircle.jsx
import React from 'react';
import IconBase from './IconBase';

const IconHelpCircle = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </IconBase>
  );
};

export default IconHelpCircle;