// src/pages/Contact/components/ContactMap.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../../components/common/Container';
import { IconMapPin } from '../../../components/icons';
import { branding } from '../../../config/theme';

const ContactMap = () => {
  return (
    <section className="py-12">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6 border border-glass-border overflow-hidden"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-text-primary">Find Us</h3>
              <p className="text-sm text-text-secondary">Our office location in Nairobi</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <IconMapPin className="w-4 h-4 text-primary-400" />
              <span>{'Nairobi, Kenya'}</span>
            </div>
          </div>

          {/* Map Container */}
          <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-background-secondary">
            <div className="absolute inset-0 flex items-center justify-center bg-glass-background">
              <div className="text-center">
                <div className="text-6xl mb-3">🗺️</div>
                <p className="text-text-secondary">
                  {branding.company.address}
                </p>
                <p className="text-xs text-text-secondary mt-2">
                  <a 
                    href="https://maps.google.com/?q=Nairobi+Kenya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    View on Google Maps →
                  </a>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default ContactMap;