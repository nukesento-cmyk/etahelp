// src/components/icons/IconRotate.jsx
import React from 'react';
import IconBase from './IconBase';

const IconRotate = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M21 12a9 9 0 1 1-3-6.7" />
      <path d="M21 3v5h-5" />
    </IconBase>
  );
};

export default IconRotate;