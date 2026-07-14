// src/components/icons/IconCheck.jsx
import React from 'react';
import IconBase from './IconBase';

const IconCheck = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <polyline points="20 6 9 17 4 12" />
    </IconBase>
  );
};

export default IconCheck;