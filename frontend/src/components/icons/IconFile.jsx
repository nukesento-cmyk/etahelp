// src/components/icons/IconFile.jsx
import React from 'react';
import IconBase from './IconBase';

const IconFile = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <polyline points="13 2 13 9 20 9" />
    </IconBase>
  );
};

export default IconFile;