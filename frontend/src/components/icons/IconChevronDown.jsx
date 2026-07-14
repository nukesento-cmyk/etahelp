// src/components/icons/IconChevronDown.jsx
import React from 'react';
import IconBase from './IconBase';

const IconChevronDown = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <polyline points="6 9 12 15 18 9" />
    </IconBase>
  );
};

export default IconChevronDown;