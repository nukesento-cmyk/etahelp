// src/pages/Track/TrackForm.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight, AlertCircle } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';

const TrackForm = ({ onTrack, loading, error, initialValue = '' }) => {
  const [reference, setReference] = useState(initialValue);
  const [localError, setLocalError] = useState('');

  const validateReference = (value) => {
    const formatted = value.trim().toUpperCase();
    // Accept both ETA-XXXXXX and just XXXXXX format
    const cleanRef = formatted.replace(/^ETA-/, '');
    if (cleanRef.length >= 4 && cleanRef.length <= 12) {
      return true;
    }
    return false;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocalError('');

    const formattedRef = reference.trim().toUpperCase();
    if (!formattedRef) {
      setLocalError('Please enter your order reference');
      return;
    }

    if (!validateReference(formattedRef)) {
      setLocalError('Invalid format. Use ETA-XXXXXX or just the reference number');
      return;
    }

    // Format with ETA- prefix if not present
    const finalRef = formattedRef.startsWith('ETA-') ? formattedRef : `ETA-${formattedRef}`;
    onTrack(finalRef);
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setReference(value);
    setLocalError('');
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            label="Order Reference"
            value={reference}
            onChange={handleChange}
            placeholder="e.g., ETA-ABC123 or ABC123"
            icon={<Search className="w-5 h-5" />}
            error={localError || error}
            required
            hint="Enter your order reference from the confirmation email"
          />
        </div>
        <div className="sm:self-end">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            icon={<ArrowRight className="w-5 h-5" />}
            className="w-full sm:w-auto"
          >
            Track
          </Button>
        </div>
      </div>

      {/* Sample Reference Hint */}
      <div className="glass rounded-lg p-3 border border-glass-border bg-accent-400/5">
        <div className="flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-accent-300 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs text-text-secondary">
              <span className="font-medium text-text-primary">Example:</span> ETA-ABC123 or ABC123
            </p>
            <p className="text-xs text-text-secondary mt-0.5">
              You can find your order reference in the confirmation email we sent you.
            </p>
          </div>
        </div>
      </div>
    </motion.form>
  );
};

export default TrackForm;