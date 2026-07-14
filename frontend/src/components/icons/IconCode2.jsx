// src/components/icons/IconCode2.jsx
import React from 'react';
import IconBase from './IconBase';

const IconCode2 = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M8 6L2 12L8 18" />
      <path d="M16 6L22 12L16 18" />
    </IconBase>
  );
};

export default IconCode2;