// src/components/icons/IconUndo.jsx
import React from 'react';
import IconBase from './IconBase';

const IconUndo = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M3 7v6h6" />
      <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
    </IconBase>
  );
};

export default IconUndo;