// src/components/icons/IconFilter.jsx
import React from 'react';
import IconBase from './IconBase';

const IconFilter = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <polygon points="22 3 2 3 10 13 10 21 14 18 14 13 22 3" />
    </IconBase>
  );
};

export default IconFilter;