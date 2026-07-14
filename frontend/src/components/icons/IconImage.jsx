// src/components/icons/IconImage.jsx
import React from 'react';
import IconBase from './IconBase';

const IconImage = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </IconBase>
  );
};

export default IconImage;