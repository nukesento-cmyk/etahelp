// src/pages/Payment/components/PaymentSummary.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Shield, FileText } from 'lucide-react';

const PaymentSummary = ({ application }) => {
  const getPackageDetails = (pkg) => {
    const packages = {
      guided: { name: 'Guided', price: 29, features: ['Standard Processing', 'Email Support'] },
      done_for_you: { name: 'Done For You', price: 79, features: ['Express Processing', 'Priority Support', 'Document Verification'] },
      expedited: { name: 'Expedited', price: 129, features: ['24-Hour Processing', 'Phone Support', 'Guaranteed Approval'] },
    };
    return packages[pkg] || packages.done_for_you;
  };

  const packageDetails = getPackageDetails(application?.package);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6 md:p-8 border border-glass-border sticky top-24"
    >
      <h2 className="text-lg font-bold text-text-primary mb-4">Order Summary</h2>

      {/* Order Reference */}
      <div className="glass rounded-lg p-3 border border-glass-border mb-4">
        <p className="text-xs text-text-secondary">Order Reference</p>
        <p className="text-sm text-text-primary font-mono font-semibold">
          {application?.order_reference || 'Loading...'}
        </p>
      </div>

      {/* Package Details */}
      <div className="space-y-4 mb-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-text-secondary">Package</p>
            <p className="text-base font-semibold text-text-primary">
              {packageDetails?.name}
            </p>
          </div>
          <p className="text-lg font-bold gradient-text">
            ${packageDetails?.price}
          </p>
        </div>

        <div className="space-y-2">
          {packageDetails?.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2 text-sm text-text-secondary">
              <Check className="w-4 h-4 text-secondary-400" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="border-t border-glass-border pt-4 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Subtotal</span>
          <span className="text-text-primary">${packageDetails?.price}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Service Fee</span>
          <span className="text-text-primary">$0.00</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Processing Fee</span>
          <span className="text-text-primary">$0.00</span>
        </div>
        <div className="border-t border-glass-border pt-2 mt-2">
          <div className="flex items-center justify-between text-base font-bold">
            <span className="text-text-primary">Total</span>
            <span className="gradient-text">${packageDetails?.price}</span>
          </div>
        </div>
      </div>

      {/* What's Included */}
      <div className="mt-6 pt-6 border-t border-glass-border">
        <p className="text-xs text-text-secondary uppercase tracking-wider mb-3">What's Included</p>
        <div className="space-y-2 text-sm text-text-secondary">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary-400" />
            <span>Complete eTA Application</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary-400" />
            <span>24/7 Customer Support</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary-400" />
            <span>Real-time Status Tracking</span>
          </div>
        </div>
      </div>

      {/* Payment Guarantee */}
      <div className="mt-6 glass rounded-lg p-4 border border-glass-border bg-secondary-400/5">
        <div className="flex items-start gap-2">
          <Shield className="w-5 h-5 text-secondary-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-text-primary">100% Secure Payment</p>
            <p className="text-xs text-text-secondary">
              Your payment is secured with bank-grade encryption. We never store your card details.
            </p>
          </div>
        </div>
      </div>

      {/* Need Help */}
      <div className="mt-4 text-center">
        <p className="text-xs text-text-secondary">
          Need help? Contact us at{' '}
          <a href="mailto:support@etahelp.co.ke" className="text-primary-400 hover:text-primary-300">
            support@etahelp.co.ke
          </a>
        </p>
      </div>
    </motion.div>
  );
};

export default PaymentSummary;