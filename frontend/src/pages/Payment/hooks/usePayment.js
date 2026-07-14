// src/pages/Payment/hooks/usePayment.js
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { applicationService } from '../../../services/application';
import { paymentService } from '../../../services/payment';
import toast from 'react-hot-toast';

export const usePayment = (applicationId) => {
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [paymentIntent, setPaymentIntent] = useState(null);
  const [mpesaCheckoutId, setMpesaCheckoutId] = useState(null);
  const [mpesaStatus, setMpesaStatus] = useState(null);
  const [pollingInterval, setPollingInterval] = useState(null);

  // Fetch application details
  useEffect(() => {
    const fetchApplication = async () => {
      try {
        // In production, fetch by ID from API
        // const data = await applicationService.getById(applicationId);
        // For demo, create mock data
        const mockData = {
          id: parseInt(applicationId),
          order_reference: `ETA-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
          package: 'done_for_you',
          total_price: 79.00,
          is_paid: false,
          first_name: 'John',
          last_name: 'Doe',
          email: 'john@example.com',
        };
        setApplication(mockData);
        setLoading(false);
      } catch (err) {
        setError('Failed to load application details');
        setLoading(false);
      }
    };

    if (applicationId) {
      fetchApplication();
    }

    return () => {
      if (pollingInterval) {
        clearInterval(pollingInterval);
      }
    };
  }, [applicationId]);

  // Process Stripe Payment
  const processStripePayment = async () => {
    try {
      const response = await paymentService.createCheckout(applicationId);
      setPaymentIntent(response);
      return response;
    } catch (error) {
      throw new Error('Failed to initialize Stripe payment');
    }
  };

  // Process M-Pesa Payment
  const processMpesaPayment = async (phoneNumber) => {
    try {
      const response = await paymentService.mpesaInitiate(applicationId, phoneNumber);
      if (response.success) {
        setMpesaCheckoutId(response.checkout_request_id);
        // Start polling for status
        startPolling(response.checkout_request_id);
        return response;
      } else {
        throw new Error(response.message || 'Failed to initiate M-Pesa payment');
      }
    } catch (error) {
      throw new Error(error.message || 'Failed to process M-Pesa payment');
    }
  };

  // Poll M-Pesa Status
  const startPolling = (checkoutId) => {
    let attempts = 0;
    const maxAttempts = 30; // 30 * 5 seconds = 2.5 minutes

    const interval = setInterval(async () => {
      attempts++;
      try {
        const status = await paymentService.mpesaStatus(checkoutId);
        setMpesaStatus(status);

        if (status.success && status.status === 'completed') {
          clearInterval(interval);
          toast.success('M-Pesa payment confirmed!');
          // Update application status
          const updatedApp = await applicationService.getById(applicationId);
          setApplication(updatedApp);
          navigate(`/payment/success?order_ref=${updatedApp.order_reference}`);
        } else if (status.status === 'failed') {
          clearInterval(interval);
          toast.error('M-Pesa payment failed. Please try again.');
        } else if (attempts >= maxAttempts) {
          clearInterval(interval);
          toast.error('Payment timeout. Please check your M-Pesa app for status.');
        }
      } catch (error) {
        console.error('Status check error:', error);
        if (attempts >= maxAttempts) {
          clearInterval(interval);
        }
      }
    }, 5000);

    setPollingInterval(interval);
    return interval;
  };

  // Check M-Pesa Status (manual)
  const checkMpesaStatus = async (checkoutId) => {
    try {
      const status = await paymentService.mpesaStatus(checkoutId);
      setMpesaStatus(status);
      return status;
    } catch (error) {
      throw new Error('Failed to check payment status');
    }
  };

  return {
    application,
    loading,
    error,
    paymentIntent,
    mpesaCheckoutId,
    mpesaStatus,
    processStripePayment,
    processMpesaPayment,
    checkMpesaStatus,
  };
};