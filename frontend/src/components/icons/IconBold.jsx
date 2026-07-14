// src/components/icons/IconBold.jsx
import React from 'react';
import IconBase from './IconBase';

const IconBold = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
      <path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
    </IconBase>
  );
};

export default IconBold;