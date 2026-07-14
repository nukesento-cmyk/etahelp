// src/components/icons/IconQuote.jsx
import React from 'react';
import IconBase from './IconBase';

const IconQuote = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 1.25-2 2v7c0 1.25.75 2 2 2h2c0 3.75-2.5 4-3 4z" />
      <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 1.25-2 2v7c0 1.25.75 2 2 2h2c0 3.75-2.5 4-3 4z" />
    </IconBase>
  );
};

export default IconQuote;