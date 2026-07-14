// src/components/icons/IconCreditCard.jsx
import React from 'react';
import IconBase from './IconBase';

const IconCreditCard = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </IconBase>
  );
};

export default IconCreditCard;