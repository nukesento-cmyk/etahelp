// src/components/icons/IconHeading1.jsx
import React from 'react';
import IconBase from './IconBase';

const IconHeading1 = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M4 6v12M12 6v12M4 12h8" />
      <path d="M18 18V6l-3 4" />
    </IconBase>
  );
};

export default IconHeading1;