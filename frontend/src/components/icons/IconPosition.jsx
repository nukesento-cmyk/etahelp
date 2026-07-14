// src/components/icons/IconPosition.jsx
import React from 'react';
import IconBase from './IconBase';

const IconPosition = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </IconBase>
  );
};

export default IconPosition;