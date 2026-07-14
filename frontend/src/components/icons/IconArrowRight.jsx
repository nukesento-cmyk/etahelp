// src/components/icons/IconArrowRight.jsx
import React from 'react';
import IconBase from './IconBase';

const IconArrowRight = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </IconBase>
  );
};

export default IconArrowRight;