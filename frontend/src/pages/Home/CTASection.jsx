// src/pages/Home/CTASection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Clock, Users, Crown } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';

const CTASection = () => {
  return (
    <section className="py-16 md:py-20 relative overflow-hidden">
      {/* Background decorative elements only */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-orange-400/5 rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-amber-300/5 rounded-full blur-3xl" />
      </div>

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-white to-amber-50/50 rounded-2xl p-8 md:p-12 lg:p-16 max-w-4xl mx-auto text-center border border-amber-200/30 shadow-xl shadow-amber-500/5"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-7xl mb-6"
          >
            🇰🇪
          </motion.div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-100/80 border border-amber-200/50 rounded-full px-4 py-2 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
            </span>
            <span className="text-amber-700 text-sm font-medium">Limited Time Offer</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
            Ready to Start Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-500">
              Kenya Adventure?
            </span>
          </h2>

          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Apply for your Kenya eTA now and get approved fast. Join thousands of satisfied travelers exploring the beauty of the savannah.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link to="/apply">
              <Button
                variant="primary"
                size="xl"
                className="bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-700 hover:to-orange-600 text-white shadow-lg shadow-amber-500/30 group"
              >
                Apply Now — It Only Takes 15 Minutes
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/track">
              <Button 
                variant="secondary" 
                size="xl"
                className="bg-gray-100/80 backdrop-blur-sm text-gray-700 border border-gray-200 hover:bg-gray-200/80"
              >
                Track Application
              </Button>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <Shield className="w-4 h-4 text-amber-500" />
              <span>Secure & Reliable</span>
            </div>
            <div className="w-px h-4 bg-gray-200 hidden sm:block" />
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-4 h-4 text-amber-500" />
              <span>Fast Processing</span>
            </div>
            <div className="w-px h-4 bg-gray-200 hidden sm:block" />
            <div className="flex items-center gap-2 text-gray-600">
              <Users className="w-4 h-4 text-amber-500" />
              <span>10,000+ Travelers</span>
            </div>
            <div className="w-px h-4 bg-gray-200 hidden sm:block" />
            <div className="flex items-center gap-2 text-gray-600">
              <Crown className="w-4 h-4 text-amber-500" />
              <span>Trusted Service</span>
            </div>
            <div className="w-px h-4 bg-gray-200 hidden sm:block" />
            <div className="flex items-center gap-2 text-gray-600">
              <span className="text-lg">🦁</span>
              <span>100% Guaranteed</span>
            </div>
          </div>

          {/* Additional Trust Indicator */}
          <div className="mt-6 pt-6 border-t border-gray-200/50 flex flex-wrap items-center justify-center gap-4 text-xs text-gray-500">
            <span>🔒 SSL Encrypted</span>
            <span className="w-px h-3 bg-gray-200" />
            <span>💳 Stripe Secure</span>
            <span className="w-px h-3 bg-gray-200" />
            <span>📱 M-Pesa Available</span>
            <span className="w-px h-3 bg-gray-200" />
            <span>✨ 24/7 Support</span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default CTASection;