// src/pages/Payment/components/StripePayment.jsx
import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { CardElement, Elements, useStripe, useElements } from '@stripe/react-stripe-js';
import { motion } from 'framer-motion';
import { Button } from '../../../components/common/Button';
import { CreditCard, Lock, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_xxx');

const StripeForm = ({ application, onSuccess, onError, setIsProcessing }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);
  const [cardError, setCardError] = useState(null);
  const [cardComplete, setCardComplete] = useState(false);

  const cardStyle = {
    style: {
      base: {
        color: '#E8E8F0',
        fontFamily: 'Inter, sans-serif',
        fontSize: '16px',
        '::placeholder': {
          color: '#6B7280',
        },
      },
      invalid: {
        color: '#EF4444',
      },
    },
  };

  const handleCardChange = (event) => {
    setCardError(event.error ? event.error.message : null);
    setCardComplete(event.complete);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!stripe || !elements) {
      toast.error('Stripe not initialized');
      return;
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      toast.error('Card element not found');
      return;
    }

    setIsLoading(true);
    setIsProcessing(true);

    try {
      // Create payment intent
      const response = await fetch('/api/payment/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          application_id: application.id,
          amount: application.total_price * 100, // Convert to cents
          currency: 'usd',
        }),
      });

      const { clientSecret } = await response.json();

      // Confirm payment with Stripe
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: `${application.first_name} ${application.last_name}`,
            email: application.email,
          },
        },
      });

      if (error) {
        throw new Error(error.message);
      }

      if (paymentIntent.status === 'succeeded') {
        toast.success('Payment successful!');
        onSuccess(paymentIntent);
      }
    } catch (error) {
      toast.error(error.message || 'Payment failed');
      onError(error);
    } finally {
      setIsLoading(false);
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="glass rounded-lg p-4 border border-glass-border">
        <div className="flex items-center gap-2 mb-3">
          <CreditCard className="w-5 h-5 text-primary-400" />
          <span className="text-sm font-medium text-text-primary">Card Details</span>
        </div>
        
        <CardElement
          options={cardStyle}
          onChange={handleCardChange}
          className="p-3 bg-glass-background rounded-lg border border-glass-border"
        />

        {cardError && (
          <div className="mt-2 flex items-start gap-2 text-red-400 text-sm">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{cardError}</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 text-xs text-text-secondary">
        <Lock className="w-4 h-4" />
        <span>Your payment is encrypted and secure</span>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        loading={isLoading}
        disabled={!stripe || !cardComplete || isLoading}
      >
        Pay ${application?.total_price}
      </Button>
    </form>
  );
};

const StripePayment = (props) => {
  return (
    <Elements stripe={stripePromise}>
      <StripeForm {...props} />
    </Elements>
  );
};

export default StripePayment;