// src/components/icons/IconHeading3.jsx
import React from 'react';
import IconBase from './IconBase';

const IconHeading3 = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M4 6v12M12 6v12M4 12h8" />
      <path d="M19 9c-2-2-4 0-4 2s2 2 3 2-3 1-3 3 2 4 4 2" />
    </IconBase>
  );
};

export default IconHeading3;