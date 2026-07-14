// src/components/icons/IconX.jsx
import React from 'react';
import IconBase from './IconBase';

const IconX = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </IconBase>
  );
};

export default IconX;