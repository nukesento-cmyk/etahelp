// src/components/icons/IconAlertCircle.jsx
import React from 'react';
import IconBase from './IconBase';

const IconAlertCircle = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </IconBase>
  );
};

export default IconAlertCircle;