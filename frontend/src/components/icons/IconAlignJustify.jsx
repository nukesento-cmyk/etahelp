// src/components/icons/IconAlignJustify.jsx
import React from 'react';
import IconBase from './IconBase';

const IconAlignJustify = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </IconBase>
  );
};

export default IconAlignJustify;