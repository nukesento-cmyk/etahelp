// src/components/icons/IconFacebook.jsx
import React from 'react';
import IconBase from './IconBase';

const IconFacebook = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </IconBase>
  );
};

export default IconFacebook;