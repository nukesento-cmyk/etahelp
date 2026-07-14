// src/components/icons/IconBarChart.jsx
import React from 'react';
import IconBase from './IconBase';

const IconBarChart = ({ size = 24, className = '', color = 'currentColor' }) => {
  return (
    <IconBase size={size} className={className} color={color}>
      <rect x="4" y="14" width="4" height="6" rx="1" />
      <rect x="10" y="8" width="4" height="12" rx="1" />
      <rect x="16" y="4" width="4" height="16" rx="1" />
    </IconBase>
  );
};

export default IconBarChart;