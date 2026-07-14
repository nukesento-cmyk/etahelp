// src/components/icons/IconBuilding.jsx
import React from 'react';
import IconBase from './IconBase';

const IconBuilding = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
      <line x1="8" y1="6" x2="16" y2="6" />
      <line x1="8" y1="10" x2="16" y2="10" />
      <line x1="8" y1="14" x2="12" y2="14" />
      <line x1="12" y1="18" x2="16" y2="18" />
    </IconBase>
  );
};

export default IconBuilding;