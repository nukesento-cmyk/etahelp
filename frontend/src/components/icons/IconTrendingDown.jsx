// src/components/icons/IconTrendingDown.jsx
import React from 'react';
import IconBase from './IconBase';

const IconTrendingDown = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
      <polyline points="17 18 23 18 23 12" />
    </IconBase>
  );
};

export default IconTrendingDown;