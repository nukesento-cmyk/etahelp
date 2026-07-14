// src/pages/Track/TrackPage.jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import TrackForm from './TrackForm';
import TrackStatus from './TrackStatus';
import { useTrack } from './hooks/useTrack';

const TrackPage = () => {
  const [searchParams] = useSearchParams();
  const [orderRef, setOrderRef] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  
  const {
    application,
    status,
    timeline,
    loading,
    error,
    trackApplication,
    resetTracking,
  } = useTrack();

  // Check URL params for order reference
  useEffect(() => {
    const ref = searchParams.get('ref');
    if (ref) {
      setOrderRef(ref);
      handleTrack(ref);
    }
  }, [searchParams]);

  const handleTrack = async (reference) => {
    setIsSearching(true);
    await trackApplication(reference);
    setIsSearching(false);
  };

  const handleReset = () => {
    resetTracking();
    setOrderRef('');
  };

  return (
    <>
      <MetaTags page="track" />

      <div className="min-h-screen py-8 md:py-12 bg-gradient-to-br from-accent-900/20 via-background-primary to-background-secondary">
        <Container maxWidth="3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-6 md:p-8 border border-glass-border"
          >
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                Track Your Application
              </h1>
              <p className="text-text-secondary text-sm">
                Enter your order reference to check the status of your Kenya eTA application
              </p>
            </div>

            {/* Track Form */}
            {!application && (
              <TrackForm
                onTrack={handleTrack}
                loading={isSearching || loading}
                error={error}
                initialValue={orderRef}
              />
            )}

            {/* Track Status */}
            <AnimatePresence mode="wait">
              {application && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <TrackStatus
                    application={application}
                    status={status}
                    timeline={timeline}
                    loading={loading}
                    onReset={handleReset}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Help Section */}
            <div className="mt-8 pt-6 border-t border-glass-border">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-text-secondary">
                  <span className="font-medium text-text-primary">Need help?</span>{' '}
                  Contact our support team for assistance.
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href="/contact"
                    className="text-sm text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    Contact Support
                  </a>
                  <span className="w-px h-4 bg-glass-border" />
                  <a
                    href="/faq"
                    className="text-sm text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    FAQ
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </div>
    </>
  );
};

export default TrackPage;