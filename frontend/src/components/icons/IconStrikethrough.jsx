// src/components/icons/IconStrikethrough.jsx
import React from 'react';
import IconBase from './IconBase';

const IconStrikethrough = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M16 4H9a3 3 0 0 0-3 3v2" />
      <path d="M14 20h-5a3 3 0 0 1-3-3v-2" />
      <line x1="3" y1="12" x2="21" y2="12" />
    </IconBase>
  );
};

export default IconStrikethrough;