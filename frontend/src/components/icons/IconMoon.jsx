// src/components/icons/IconMoon.jsx
import React from 'react';
import IconBase from './IconBase';

const IconMoon = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </IconBase>
  );
};

export default IconMoon;