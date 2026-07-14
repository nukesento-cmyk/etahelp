// src/components/icons/IconTrendingUp.jsx
import React from 'react';
import IconBase from './IconBase';

const IconTrendingUp = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </IconBase>
  );
};

export default IconTrendingUp;