// src/components/icons/IconRefresh.jsx
import React from 'react';
import IconBase from './IconBase';

const IconRefresh = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <polyline points="23 4 23 10 17 10" />
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
    </IconBase>
  );
};

export default IconRefresh;