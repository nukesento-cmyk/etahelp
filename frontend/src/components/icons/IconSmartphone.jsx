// src/components/icons/IconSmartphone.jsx
import React from 'react';
import IconBase from './IconBase';

const IconSmartphone = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </IconBase>
  );
};

export default IconSmartphone;