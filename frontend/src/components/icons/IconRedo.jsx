// src/components/icons/IconRedo.jsx
import React from 'react';
import IconBase from './IconBase';

const IconRedo = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M21 7v6h-6" />
      <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13" />
    </IconBase>
  );
};

export default IconRedo;