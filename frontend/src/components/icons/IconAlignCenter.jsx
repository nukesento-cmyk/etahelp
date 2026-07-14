// src/components/icons/IconAlignCenter.jsx
import React from 'react';
import IconBase from './IconBase';

const IconAlignCenter = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="5" y1="12" x2="19" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </IconBase>
  );
};

export default IconAlignCenter;