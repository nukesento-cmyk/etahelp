import React from 'react';

export const Container = ({ children, maxWidth = '7xl', className = '' }) => {
  return (
    <div className={`max-w-${maxWidth} mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
};