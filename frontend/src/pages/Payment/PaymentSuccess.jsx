// src/pages/Payment/PaymentSuccess.jsx
import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { CheckCircle, ArrowRight, Mail, FileText, Clock, Share2 } from 'lucide-react';
import toast from 'react-hot-toast';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [orderRef, setOrderRef] = useState('');

  useEffect(() => {
    const ref = searchParams.get('order_ref');
    if (ref) {
      setOrderRef(ref);
      toast.success('Payment completed successfully!');
    }
  }, [searchParams]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Kenya eTA Application',
        text: `I just applied for my Kenya eTA! Order reference: ${orderRef}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  return (
    <>
      <MetaTags page="success" />

      <div className="min-h-screen py-12 bg-gradient-to-br from-secondary-900/20 via-background-primary to-background-secondary">
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-8 md:p-12 border border-glass-border text-center"
          >
            {/* Success Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="w-24 h-24 rounded-full bg-secondary-400/20 flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-14 h-14 text-secondary-400" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                Payment Successful! 🎉
              </h1>
              <p className="text-text-secondary text-lg">
                Your application is now being processed.
              </p>
            </motion.div>

            {/* Order Reference */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass rounded-lg p-4 border border-glass-border mt-6"
            >
              <p className="text-sm text-text-secondary">Order Reference</p>
              <p className="text-2xl font-mono font-bold text-primary-400">
                {orderRef || 'Loading...'}
              </p>
            </motion.div>

            {/* Next Steps */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-left"
            >
              <h3 className="text-sm font-semibold text-text-primary mb-3">
                What happens next?
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary-400/20 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-xs text-primary-400 font-bold">1</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">Payment Confirmed</p>
                    <p className="text-xs text-text-secondary">
                      Your payment has been verified and confirmed.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary-400/20 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-xs text-primary-400 font-bold">2</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">Application Processing</p>
                    <p className="text-xs text-text-secondary">
                      We're reviewing your application and submitting it to authorities.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary-400/20 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-xs text-primary-400 font-bold">3</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">Receive eTA</p>
                    <p className="text-xs text-text-secondary">
                      Your approved eTA will be sent to your email within 24-72 hours.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <Link to={`/track?ref=${orderRef}`} className="flex-1">
                <Button variant="primary" size="lg" fullWidth icon={<FileText className="w-5 h-5" />}>
                  Track Application
                </Button>
              </Link>
              <Button
                variant="secondary"
                size="lg"
                onClick={handleShare}
                icon={<Share2 className="w-5 h-5" />}
              >
                Share
              </Button>
            </motion.div>

            {/* Email Notification */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-6 flex items-center justify-center gap-2 text-sm text-text-secondary"
            >
              <Mail className="w-4 h-4" />
              <span>Confirmation email sent to your inbox</span>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 pt-6 border-t border-glass-border"
            >
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-text-secondary">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>Processing: 24-72 hours</span>
                </div>
                <span className="w-px h-4 bg-glass-border" />
                <div className="flex items-center gap-1">
                  <span>💳</span>
                  <span>Payment confirmed</span>
                </div>
                <span className="w-px h-4 bg-glass-border" />
                <Link
                  to="/contact"
                  className="text-primary-400 hover:text-primary-300 transition-colors"
                >
                  Need help? Contact us
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </div>
    </>
  );
};

export default PaymentSuccess;