// src/components/icons/IconChevronRight.jsx
import React from 'react';
import IconBase from './IconBase';

const IconChevronRight = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <polyline points="9 18 15 12 9 6" />
    </IconBase>
  );
};

export default IconChevronRight;