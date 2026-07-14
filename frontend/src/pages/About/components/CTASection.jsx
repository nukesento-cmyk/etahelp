// src/pages/About/components/CTASection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Container } from '../../../components/common/Container';
import { Button } from '../../../components/common/Button';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/20 via-secondary-900/20 to-accent-900/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-500/5 rounded-full blur-3xl" />
      </div>

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8 md:p-12 lg:p-16 border border-glass-border max-w-4xl mx-auto"
        >
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your
              <span className="gradient-text block">Kenya Adventure?</span>
            </h2>
            <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied travelers who trusted eTAhelp with their 
              Kenya eTA application.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Link to="/apply">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="w-5 h-5" />}
                  className="group"
                >
                  Apply Now
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="secondary" size="lg">
                  Contact Us
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-text-secondary">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary-400" />
                <a href="mailto:info@etahelp.co.ke" className="hover:text-primary-400 transition-colors">
                  info@etahelp.co.ke
                </a>
              </div>
              <div className="w-px h-4 bg-glass-border hidden sm:block" />
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary-400" />
                <a href="tel:+254700000000" className="hover:text-primary-400 transition-colors">
                  +254 700 000 000
                </a>
              </div>
              <div className="w-px h-4 bg-glass-border hidden sm:block" />
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary-400" />
                <span>Nairobi, Kenya</span>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default CTASection;