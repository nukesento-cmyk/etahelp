// src/components/icons/IconCheckCircle.jsx
import React from 'react';
import IconBase from './IconBase';

const IconCheckCircle = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </IconBase>
  );
};

export default IconCheckCircle;