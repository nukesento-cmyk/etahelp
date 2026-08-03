// src/components/forms/FormCard.jsx
import React from 'react';

export const FormCard = ({ children, className = '' }) => {
  return (
    <div className={`glass rounded-xl p-6 md:p-8 border border-glass-border ${className}`}>
      {children}
    </div>
  );
};

export default FormCard;