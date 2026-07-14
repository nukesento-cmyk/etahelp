// src/pages/Contact/ContactPage.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import ContactHero from './components/ContactHero';
import ContactForm from './components/ContactForm';
import ContactInfo from './components/ContactInfo';
import ContactMap from './components/ContactMap';
import ContactFAQs from './components/ContactFAQs';

const ContactPage = () => {
  return (
    <>
      <MetaTags page="contact" />

      <div className="min-h-screen bg-background-primary">
        <ContactHero />
        
        <Container className="py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
            
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <ContactInfo />
            </div>
          </div>
        </Container>

        {/* Map */}
        <ContactMap />

        {/* FAQs */}
        <ContactFAQs />
      </div>
    </>
  );
};

export default ContactPage;