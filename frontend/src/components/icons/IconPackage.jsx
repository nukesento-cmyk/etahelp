// src/components/icons/IconPackage.jsx
import React from 'react';
import IconBase from './IconBase';

const IconPackage = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M20 7L12 12L4 7" />
      <path d="M12 12L12 21" />
      <path d="M20 7V17L12 21" />
      <path d="M4 7V17L12 21" />
      <path d="M20 7L12 12L4 7" />
      <path d="M12 12L12 21" />
      <path d="M20 7V17L12 21" />
      <path d="M4 7V17L12 21" />
    </IconBase>
  );
};

export default IconPackage;