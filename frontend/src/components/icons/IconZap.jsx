// src/components/icons/IconZap.jsx
import React from 'react';
import IconBase from './IconBase';

const IconZap = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </IconBase>
  );
};

export default IconZap;