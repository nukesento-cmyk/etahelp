// src/components/icons/IconSearch.jsx
import React from 'react';
import IconBase from './IconBase';

const IconSearch = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </IconBase>
  );
};

export default IconSearch;