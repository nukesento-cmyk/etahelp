// src/pages/Payment/components/MpesaPayment.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../../../components/common/Button';
import { Input } from '../../../components/common/Input';
import { 
  IconSmartphone, 
  IconPhone, 
  IconCheckCircle, 
  IconAlertCircle, 
  IconClock, 
  IconLoader,
  IconShield
} from '../../../components/icons';
import toast from 'react-hot-toast';

const MpesaPayment = ({ 
  application, 
  onSuccess, 
  onError, 
  setIsProcessing,
  isProcessing 
}) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [step, setStep] = useState('form'); // 'form', 'processing', 'confirming', 'success', 'error'
  const [error, setError] = useState('');
  const [checkoutId, setCheckoutId] = useState('');
  const [status, setStatus] = useState(null);
  const [receivingPhone, setReceivingPhone] = useState('');

  // Get the receiving phone number from backend
  React.useEffect(() => {
    const fetchReceivingPhone = async () => {
      try {
        const response = await fetch('/api/mpesa/receiving-phone');
        const data = await response.json();
        setReceivingPhone(data.phone);
      } catch (error) {
        console.error('Failed to fetch receiving phone:', error);
      }
    };
    fetchReceivingPhone();
  }, []);

  const formatPhoneNumber = (value) => {
    // Remove all non-digit characters
    const digits = value.replace(/\D/g, '');
    return digits;
  };

  const validatePhoneNumber = (number) => {
    const formatted = formatPhoneNumber(number);
    // Accept: 254712345678, 0712345678, 712345678
    if (formatted.length === 12 && formatted.startsWith('254')) return true;
    if (formatted.length === 10 && formatted.startsWith('07')) return true;
    if (formatted.length === 9 && formatted.startsWith('7')) return true;
    return false;
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    setPhoneNumber(value);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formatted = formatPhoneNumber(phoneNumber);
    if (!validatePhoneNumber(formatted)) {
      setError('Please enter a valid M-Pesa phone number (e.g., 0712345678 or 254712345678)');
      return;
    }

    // Format to 254XXXXXXXXX for API
    let apiPhone = formatted;
    if (formatted.startsWith('07')) {
      apiPhone = '254' + formatted.slice(1);
    } else if (formatted.startsWith('7') && formatted.length === 9) {
      apiPhone = '254' + formatted;
    }

    setStep('processing');
    setIsProcessing(true);

    try {
      // Initiate M-Pesa STK Push
      const response = await fetch('/api/mpesa/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          application_id: application.id,
          phone_number: apiPhone,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setCheckoutId(data.checkout_request_id);
        setStep('confirming');
        toast.success(`M-Pesa STK Push sent to ${phoneNumber}! Check your phone.`);
        toast.info(`You will receive a prompt on ${phoneNumber} to enter your PIN.`);
        
        // Start polling for status
        pollStatus(data.checkout_request_id);
      } else {
        throw new Error(data.message || 'Failed to initiate M-Pesa payment');
      }
    } catch (error) {
      setStep('error');
      setError(error.message);
      toast.error(error.message);
      onError(error);
      setIsProcessing(false);
    }
  };

  const pollStatus = async (checkoutId) => {
    let attempts = 0;
    const maxAttempts = 30;
    let interval;

    const checkStatus = async () => {
      try {
        const response = await fetch(`/api/mpesa/status/${checkoutId}`);
        const data = await response.json();

        setStatus(data);

        if (data.success && data.status === 'completed') {
          clearInterval(interval);
          setStep('success');
          toast.success('Payment confirmed!');
          onSuccess(data);
          setIsProcessing(false);
          return;
        }

        if (data.status === 'failed' || data.status === 'cancelled') {
          clearInterval(interval);
          setStep('error');
          setError('Payment failed or was cancelled. Please try again.');
          toast.error('Payment failed');
          setIsProcessing(false);
          return;
        }

        attempts++;
        if (attempts >= maxAttempts) {
          clearInterval(interval);
          setStep('error');
          setError('Payment timeout. Please check your M-Pesa app for status.');
          toast.error('Payment timeout');
          setIsProcessing(false);
        }
      } catch (error) {
        console.error('Status check error:', error);
        attempts++;
        if (attempts >= maxAttempts) {
          clearInterval(interval);
          setStep('error');
          setError('Failed to check payment status.');
          setIsProcessing(false);
        }
      }
    };

    interval = setInterval(checkStatus, 5000);
    // First check immediately
    setTimeout(checkStatus, 2000);

    return () => clearInterval(interval);
  };

  const handleRetry = () => {
    setStep('form');
    setError('');
    setCheckoutId('');
    setStatus(null);
    setIsProcessing(false);
  };

  return (
    <div className="space-y-4">
      <AnimatePresence mode="wait">
        {/* Form Step */}
        {step === 'form' && (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="glass rounded-lg p-4 border border-glass-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-secondary-400/20 text-secondary-400">
                  <IconSmartphone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-medium text-text-primary">M-Pesa Payment</h3>
                  <p className="text-xs text-text-secondary">
                    You'll receive a prompt on your phone to complete payment
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-text-secondary">
                  <span className="font-medium text-text-primary">Amount:</span>
                  <span className="gradient-text font-bold">KES {(application?.total_price * 150).toLocaleString()}</span>
                  <span className="text-xs text-text-secondary">(~${application?.total_price} USD)</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-text-secondary">
                  <span className="font-medium text-text-primary">Reference:</span>
                  <span className="font-mono text-xs">{application?.order_reference}</span>
                </div>
                {receivingPhone && (
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <span className="font-medium text-text-primary">Pay to:</span>
                    <span className="text-xs">{receivingPhone}</span>
                  </div>
                )}
              </div>
            </div>

            <Input
              label="M-Pesa Phone Number"
              type="tel"
              value={phoneNumber}
              onChange={handlePhoneChange}
              placeholder="0712345678 or 254712345678"
              icon={<IconPhone className="w-5 h-5" />}
              error={error}
              required
              hint="Enter the phone number registered with M-Pesa"
            />

            <div className="glass rounded-lg p-3 border border-glass-border bg-secondary-400/5">
              <div className="flex items-start gap-2">
                <IconAlertCircle className="w-4 h-4 text-secondary-400 shrink-0 mt-0.5" />
                <div className="text-xs text-text-secondary">
                  <p>You will receive a prompt on your M-Pesa phone to authorize payment.</p>
                  <p className="mt-1">Standard M-Pesa charges apply.</p>
                  <p className="mt-1 text-secondary-400">Payment goes to: {receivingPhone || 'eTAhelp'}</p>
                </div>
              </div>
            </div>

            <Button
              type="submit"
              variant="success"
              size="lg"
              fullWidth
              icon={<IconSmartphone className="w-5 h-5" />}
            >
              Pay with M-Pesa
            </Button>
          </motion.form>
        )}

        {/* Processing Step */}
        {step === 'processing' && (
          <motion.div
            key="processing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-secondary-400 border-t-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <IconSmartphone className="w-8 h-8 text-secondary-400" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-text-primary">
                Initializing M-Pesa Payment
              </h3>
              <p className="text-sm text-text-secondary max-w-sm">
                Please wait while we connect to M-Pesa...
              </p>
            </div>
          </motion.div>
        )}

        {/* Confirming Step */}
        {step === 'confirming' && (
          <motion.div
            key="confirming"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="animate-pulse rounded-full h-16 w-16 border-4 border-primary-400 border-t-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <IconClock className="w-8 h-8 text-primary-400 animate-pulse" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-text-primary">
                Check Your Phone
              </h3>
              <p className="text-sm text-text-secondary max-w-sm">
                We've sent an STK Push to your phone. Please enter your M-Pesa PIN to complete the payment.
              </p>
              <div className="glass rounded-lg p-3 border border-glass-border text-left w-full">
                <p className="text-xs text-text-secondary">
                  <span className="font-medium text-text-primary">Status:</span>
                  {status?.success && status.status === 'pending' && (
                    <span className="text-primary-400 ml-1">Waiting for confirmation...</span>
                  )}
                  {!status && (
                    <span className="text-text-secondary ml-1">Waiting for response...</span>
                  )}
                </p>
                {status?.success && status.status === 'pending' && (
                  <p className="text-xs text-text-secondary mt-1">
                    <span className="font-medium text-text-primary">Request ID:</span>
                    <span className="font-mono ml-1">{checkoutId.slice(0, 12)}...</span>
                  </p>
                )}
                <p className="text-xs text-text-secondary mt-1">
                  <span className="font-medium text-text-primary">Pay to:</span>
                  <span className="ml-1">{receivingPhone}</span>
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Success Step */}
        {step === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="rounded-full h-16 w-16 bg-secondary-400/20 flex items-center justify-center">
                <IconCheckCircle className="w-10 h-10 text-secondary-400" />
              </div>
              <h3 className="text-xl font-bold gradient-text">
                Payment Successful!
              </h3>
              <p className="text-sm text-text-secondary max-w-sm">
                Your M-Pesa payment has been confirmed. Your application is now being processed.
              </p>
              <div className="glass rounded-lg p-3 border border-glass-border w-full">
                <p className="text-xs text-text-secondary">
                  <span className="font-medium text-text-primary">Order Reference:</span>
                  <span className="font-mono ml-1 text-primary-400">{application?.order_reference}</span>
                </p>
                <p className="text-xs text-text-secondary mt-1">
                  <span className="font-medium text-text-primary">Status:</span>
                  <span className="text-secondary-400 ml-1">Payment Confirmed</span>
                </p>
                <p className="text-xs text-text-secondary mt-1">
                  <span className="font-medium text-text-primary">Paid to:</span>
                  <span className="ml-1">{receivingPhone}</span>
                </p>
              </div>
              <Button
                variant="primary"
                onClick={() => window.location.href = `/track?ref=${application?.order_reference}`}
              >
                Track Application
              </Button>
            </div>
          </motion.div>
        )}

        {/* Error Step */}
        {step === 'error' && (
          <motion.div
            key="error"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="rounded-full h-16 w-16 bg-red-500/20 flex items-center justify-center">
                <IconAlertCircle className="w-10 h-10 text-red-400" />
              </div>
              <h3 className="text-lg font-semibold text-red-400">
                Payment Failed
              </h3>
              <p className="text-sm text-text-secondary max-w-sm">
                {error || 'There was an issue with your M-Pesa payment. Please try again.'}
              </p>
              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  onClick={handleRetry}
                >
                  Try Again
                </Button>
                <Button
                  variant="primary"
                  onClick={() => window.location.href = '/payment/' + application.id}
                >
                  Choose Another Method
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MpesaPayment;