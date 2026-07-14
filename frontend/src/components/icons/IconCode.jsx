// src/components/icons/IconCode.jsx
import React from 'react';
import IconBase from './IconBase';

const IconCode = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </IconBase>
  );
};

export default IconCode;