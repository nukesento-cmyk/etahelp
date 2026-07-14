// src/components/icons/IconArrowLeft.jsx
import React from 'react';
import IconBase from './IconBase';

const IconArrowLeft = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </IconBase>
  );
};

export default IconArrowLeft;