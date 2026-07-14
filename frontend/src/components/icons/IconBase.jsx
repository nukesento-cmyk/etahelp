// src/components/icons/IconBase.jsx
import React from 'react';

const IconBase = ({ 
  children, 
  size = 24, 
  className = '', 
  color = 'currentColor',
  strokeWidth = 1.5,
  ...props 
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`flex-shrink-0 ${className}`}
      {...props}
    >
      {children}
    </svg>
  );
};

export default IconBase;