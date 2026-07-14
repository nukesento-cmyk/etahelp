// src/components/icons/IconSend.jsx
import React from 'react';
import IconBase from './IconBase';

const IconSend = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </IconBase>
  );
};

export default IconSend;