// src/pages/Payment/PaymentCancel.jsx
import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { XCircle, ArrowLeft, RefreshCw, Mail } from 'lucide-react';

const PaymentCancel = () => {
  const [searchParams] = useSearchParams();
  const orderRef = searchParams.get('order_ref');

  return (
    <>
      <MetaTags page="payment" customTitle="Payment Cancelled | eTAhelp" />

      <div className="min-h-screen py-12 bg-gradient-to-br from-red-900/20 via-background-primary to-background-secondary">
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-8 md:p-12 border border-glass-border text-center"
          >
            {/* Error Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="w-24 h-24 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-6"
            >
              <XCircle className="w-14 h-14 text-red-400" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold text-red-400 mb-2">
                Payment Cancelled
              </h1>
              <p className="text-text-secondary text-lg">
                Your payment was not completed.
              </p>
            </motion.div>

            {orderRef && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass rounded-lg p-4 border border-glass-border mt-6"
              >
                <p className="text-sm text-text-secondary">Order Reference</p>
                <p className="text-xl font-mono font-bold text-primary-400">
                  {orderRef}
                </p>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8"
            >
              <p className="text-sm text-text-secondary">
                Don't worry, you can try again or choose a different payment method.
              </p>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <Link to={`/payment/${orderRef || '1'}`} className="flex-1">
                <Button variant="primary" size="lg" fullWidth icon={<RefreshCw className="w-5 h-5" />}>
                  Try Again
                </Button>
              </Link>
              <Link to="/" className="flex-1">
                <Button variant="secondary" size="lg" fullWidth icon={<ArrowLeft className="w-5 h-5" />}>
                  Go Home
                </Button>
              </Link>
            </motion.div>

            {/* Support */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-8 pt-6 border-t border-glass-border"
            >
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-text-secondary">
                <div className="flex items-center gap-1">
                  <Mail className="w-4 h-4" />
                  <span>Need help?</span>
                </div>
                <Link
                  to="/contact"
                  className="text-primary-400 hover:text-primary-300 transition-colors"
                >
                  Contact Support
                </Link>
                <span className="w-px h-4 bg-glass-border" />
                <Link
                  to="/faq"
                  className="text-primary-400 hover:text-primary-300 transition-colors"
                >
                  FAQ
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </div>
    </>
  );
};

export default PaymentCancel;