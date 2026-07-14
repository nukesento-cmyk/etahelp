import React from 'react';
import { Loader2 } from 'lucide-react';

export const Button = ({
  variant = 'primary',
  size = 'md',
  children,
  loading = false,
  className = '',
  fullWidth = false,
  icon,
  ...props
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-primary-400 to-orange-500 text-white shadow-lg hover:shadow-primary-400/25 hover:scale-105',
    secondary: 'glass text-text-primary hover:bg-white/10 hover:scale-105',
    success: 'bg-gradient-to-r from-secondary-400 to-green-600 text-white shadow-lg hover:shadow-secondary-400/25 hover:scale-105',
    danger: 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg hover:shadow-red-500/25 hover:scale-105',
    ghost: 'bg-transparent border border-glass-border text-text-primary hover:bg-white/5',
    link: 'text-primary-400 hover:text-primary-300 underline-offset-2 hover:underline',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
    xl: 'px-8 py-4 text-xl',
  };

  return (
    <button
      className={`
        ${variants[variant]}
        ${sizes[size]}
        rounded-lg font-medium transition-all duration-300
        ${fullWidth ? 'w-full' : ''}
        ${loading ? 'opacity-70 cursor-not-allowed' : ''}
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      disabled={loading}
      {...props}
    >
      {loading ? (
        <div className="flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" />
          Loading...
        </div>
      ) : (
        <div className="flex items-center justify-center gap-2">
          {icon}
          {children}
        </div>
      )}
    </button>
  );
};