// src/components/icons/IconMinus.jsx
import React from 'react';
import IconBase from './IconBase';

const IconMinus = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <line x1="5" y1="12" x2="19" y2="12" />
    </IconBase>
  );
};

export default IconMinus;