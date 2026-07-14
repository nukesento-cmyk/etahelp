// src/pages/Payment/PaymentPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import PaymentSummary from './components/PaymentSummary';
import PaymentMethodSelector from './components/PaymentMethodSelector';
import StripePayment from './components/StripePayment';
import MpesaPayment from './components/MpesaPayment';
import { usePayment } from './hooks/usePayment';
import { CreditCard, Smartphone, Shield, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

const PaymentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState('stripe');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const {
    application,
    loading,
    error,
    paymentIntent,
    processStripePayment,
    processMpesaPayment,
    mpesaStatus,
    checkMpesaStatus,
  } = usePayment(id);

  useEffect(() => {
    if (error) {
      toast.error(error);
      navigate('/apply');
    }
  }, [error, navigate]);

  const handlePaymentSuccess = (data) => {
    toast.success('Payment successful!');
    navigate(`/payment/success?order_ref=${application?.order_reference}`);
  };

  const handlePaymentError = (error) => {
    toast.error(error.message || 'Payment failed. Please try again.');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-400 mx-auto"></div>
          <p className="text-text-secondary mt-4">Loading payment details...</p>
        </div>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-text-secondary">Application not found</p>
          <Button onClick={() => navigate('/apply')} className="mt-4">
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <MetaTags page="payment" />

      <div className="min-h-screen py-8 md:py-12 bg-gradient-to-br from-primary-900/20 via-background-primary to-background-secondary">
        <Container maxWidth="4xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Payment Methods */}
            <div className="lg:col-span-2">
              <div className="glass rounded-2xl p-6 md:p-8 border border-glass-border">
                <h1 className="text-2xl font-bold text-text-primary mb-2">
                  Complete Your Payment
                </h1>
                <p className="text-text-secondary text-sm mb-6">
                  Choose your preferred payment method to complete your eTA application
                </p>

                {/* Payment Method Selector */}
                <PaymentMethodSelector
                  selected={selectedMethod}
                  onSelect={setSelectedMethod}
                />

                {/* Payment Forms */}
                <div className="mt-6">
                  {selectedMethod === 'stripe' && (
                    <StripePayment
                      application={application}
                      onSuccess={handlePaymentSuccess}
                      onError={handlePaymentError}
                      setIsProcessing={setIsProcessing}
                    />
                  )}

                  {selectedMethod === 'mpesa' && (
                    <MpesaPayment
                      application={application}
                      onSuccess={handlePaymentSuccess}
                      onError={handlePaymentError}
                      setIsProcessing={setIsProcessing}
                      isProcessing={isProcessing}
                    />
                  )}
                </div>

                {/* Security Badge */}
                <div className="mt-6 flex items-center justify-center gap-6 text-xs text-text-secondary">
                  <div className="flex items-center gap-1">
                    <Lock className="w-4 h-4 text-secondary-400" />
                    <span>Secure Payment</span>
                  </div>
                  <div className="w-px h-4 bg-glass-border" />
                  <div className="flex items-center gap-1">
                    <Shield className="w-4 h-4 text-secondary-400" />
                    <span>PCI Compliant</span>
                  </div>
                  <div className="w-px h-4 bg-glass-border" />
                  <div className="flex items-center gap-1">
                    <span className="text-lg">🔒</span>
                    <span>Encrypted</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Payment Summary */}
            <div className="lg:col-span-1">
              <PaymentSummary application={application} />
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default PaymentPage;