// src/pages/Payment/components/PaymentMethodSelector.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, Check } from 'lucide-react';

const PaymentMethodSelector = ({ selected, onSelect }) => {
  const methods = [
    {
      id: 'stripe',
      label: 'Credit / Debit Card',
      icon: <CreditCard className="w-6 h-6" />,
      description: 'Visa, Mastercard, Amex',
      color: 'primary',
    },
    {
      id: 'mpesa',
      label: 'M-Pesa',
      icon: <Smartphone className="w-6 h-6" />,
      description: 'Mobile Money',
      color: 'secondary',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {methods.map((method) => {
        const isSelected = selected === method.id;

        return (
          <motion.button
            key={method.id}
            onClick={() => onSelect(method.id)}
            className={`
              relative flex items-center gap-4 p-4 rounded-lg border-2 transition-all duration-300
              ${isSelected
                ? `border-${method.color}-400 bg-${method.color}-400/10`
                : 'border-glass-border bg-glass-background hover:border-glass-border/50'
              }
            `}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className={`
              p-2 rounded-lg
              ${isSelected ? `text-${method.color}-400` : 'text-text-secondary'}
            `}>
              {method.icon}
            </div>
            
            <div className="flex-1 text-left">
              <p className={`font-medium ${isSelected ? 'text-text-primary' : 'text-text-secondary'}`}>
                {method.label}
              </p>
              <p className="text-xs text-text-secondary">{method.description}</p>
            </div>

            {isSelected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`
                  w-6 h-6 rounded-full flex items-center justify-center
                  bg-${method.color}-400 text-white
                `}
              >
                <Check className="w-4 h-4" />
              </motion.div>
            )}
          </motion.button>
        );
      })}
    </div>
  );
};

export default PaymentMethodSelector;