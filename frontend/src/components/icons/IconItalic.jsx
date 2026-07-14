// src/components/icons/IconItalic.jsx
import React from 'react';
import IconBase from './IconBase';

const IconItalic = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <line x1="19" y1="4" x2="10" y2="4" />
      <line x1="14" y1="20" x2="5" y2="20" />
      <line x1="15" y1="4" x2="9" y2="20" />
    </IconBase>
  );
};

export default IconItalic;