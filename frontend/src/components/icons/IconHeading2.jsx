// src/components/icons/IconHeading2.jsx
import React from 'react';
import IconBase from './IconBase';

const IconHeading2 = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <path d="M4 6v12M12 6v12M4 12h8" />
      <path d="M18 12c0-2 1.5-3 3-3s3 1.5 3 3-1.5 3-3 3l-4 4h6" />
    </IconBase>
  );
};

export default IconHeading2;