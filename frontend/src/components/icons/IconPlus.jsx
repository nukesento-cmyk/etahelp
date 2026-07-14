// src/components/icons/IconPlus.jsx
import React from 'react';
import IconBase from './IconBase';

const IconPlus = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </IconBase>
  );
};

export default IconPlus;