// src/components/icons/IconMail.jsx
import React from 'react';
import IconBase from './IconBase';

const IconMail = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 7L12 13 2 7" />
    </IconBase>
  );
};

export default IconMail;