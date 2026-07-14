import React from 'react';

export const Card = ({
  children,
  variant = 'glass',
  padding = 'lg',
  className = '',
  hover = false,
  ...props
}) => {
  const variants = {
    glass: 'glass',
    solid: 'bg-background-secondary border border-glass-border',
    transparent: 'bg-transparent',
  };

  const paddings = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  };

  return (
    <div
      className={`
        ${variants[variant]}
        ${paddings[padding]}
        rounded-xl
        ${hover ? 'hover:scale-[1.02] hover:shadow-xl transition-all duration-300' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};