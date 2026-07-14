// src/components/icons/IconChevronLeft.jsx
import React from 'react';
import IconBase from './IconBase';

const IconChevronLeft = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <polyline points="15 18 9 12 15 6" />
    </IconBase>
  );
};

export default IconChevronLeft;