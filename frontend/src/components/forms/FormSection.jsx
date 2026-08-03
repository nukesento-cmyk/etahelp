// src/components/forms/FormSection.jsx
import React from 'react';

export const FormSection = ({ title, icon, children, className = '' }) => {
  return (
    <div className={`mt-8 pt-6 border-t border-glass-border ${className}`}>
      {title && (
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
          {icon && <span className="text-text-secondary">{icon}</span>}
          {title}
        </h3>
      )}
      {children}
    </div>
  );
};

export default FormSection;