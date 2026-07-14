// src/pages/Admin/components/AdminModal.jsx
import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IconX, IconAlertCircle } from '../../../components/icons';

const AdminModal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showClose = true,
  closeOnOutsideClick = true,
  closeOnEscape = true,
  className = '',
  actions,
  loading = false,
  loadingText = 'Loading...'
}) => {
  const modalRef = useRef(null);

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-6xl',
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && closeOnEscape && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, closeOnEscape, onClose]);

  const handleOutsideClick = (e) => {
    if (closeOnOutsideClick && modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={handleOutsideClick}
        >
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`
              glass rounded-2xl border border-glass-border w-full
              ${sizes[size]} ${className}
              max-h-[90vh] flex flex-col
            `}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-glass-border shrink-0">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-semibold text-text-primary">
                  {title}
                </h3>
                {loading && (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-400 border-t-transparent"></div>
                    <span className="text-xs text-text-secondary">{loadingText}</span>
                  </div>
                )}
              </div>
              {showClose && (
                <button
                  onClick={onClose}
                  className="p-1 rounded-lg hover:bg-white/5 text-text-secondary hover:text-text-primary transition-colors"
                  aria-label="Close modal"
                >
                  <IconX className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4">
              {children}
            </div>

            {/* Footer */}
            {actions && (
              <div className="flex flex-wrap items-center justify-end gap-3 p-4 border-t border-glass-border shrink-0">
                {actions.map((action, index) => (
                  <button
                    key={index}
                    onClick={action.onClick}
                    disabled={action.disabled || loading}
                    className={`
                      px-4 py-2 rounded-lg text-sm font-medium transition-all
                      ${action.variant === 'primary'
                        ? 'glass border-primary-400/50 text-primary-400 hover:bg-primary-400/10'
                        : action.variant === 'danger'
                        ? 'glass border-red-400/50 text-red-400 hover:bg-red-400/10'
                        : action.variant === 'success'
                        ? 'glass border-secondary-400/50 text-secondary-400 hover:bg-secondary-400/10'
                        : 'glass border-glass-border text-text-secondary hover:bg-white/5'
                      }
                      ${action.disabled || loading ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                  >
                    {action.loading ? (
                      <span className="flex items-center gap-2">
                        <span className="animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent" />
                        {action.label}
                      </span>
                    ) : (
                      action.label
                    )}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AdminModal;