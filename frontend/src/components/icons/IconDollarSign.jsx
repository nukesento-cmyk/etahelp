// src/components/icons/IconDollarSign.jsx
import React from 'react';
import IconBase from './IconBase';

const IconDollarSign = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </IconBase>
  );
};

export default IconDollarSign;