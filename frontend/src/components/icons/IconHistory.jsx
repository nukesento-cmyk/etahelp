// src/components/icons/IconHistory.jsx
import React from 'react';
import IconBase from './IconBase';

const IconHistory = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </IconBase>
  );
};

export default IconHistory;