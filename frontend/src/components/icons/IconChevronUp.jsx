// src/components/icons/IconChevronUp.jsx
import React from 'react';
import IconBase from './IconBase';

const IconChevronUp = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <polyline points="18 15 12 9 6 15" />
    </IconBase>
  );
};

export default IconChevronUp;