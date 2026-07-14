// src/components/icons/IconUnderline.jsx
import React from 'react';
import IconBase from './IconBase';

const IconUnderline = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3" />
      <line x1="4" y1="21" x2="20" y2="21" />
    </IconBase>
  );
};

export default IconUnderline;