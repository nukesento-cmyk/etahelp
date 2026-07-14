// src/pages/Contact/components/ContactInfo.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { branding } from '../../../config/theme';
import {
  IconMapPin,
  IconMail,
  IconPhone,
  IconClock,
  IconFacebook,
  IconTwitter,
  IconInstagram,
  IconYoutube,
  IconLinkedin
} from '../../../components/icons';

const ContactInfo = () => {
  // Safely access branding properties with fallbacks
  const company = branding?.company || {};
  const social = branding?.social || {};

  const infoItems = [
    {
      icon: <IconMapPin className="w-6 h-6" />,
      title: 'Address',
      details: company.address || 'Nairobi, Kenya',
      link: 'https://maps.google.com/?q=Nairobi+Kenya',
      color: 'primary',
    },
    {
      icon: <IconMail className="w-6 h-6" />,
      title: 'Email',
      details: company.email || 'info@etahelp.co.ke',
      link: `mailto:${company.email || 'info@etahelp.co.ke'}`,
      color: 'secondary',
    },
    {
      icon: <IconPhone className="w-6 h-6" />,
      title: 'Phone',
      details: company.phone || '+254 700 000 000',
      link: `tel:${(company.phone || '+254700000000').replace(/\s/g, '')}`,
      color: 'accent',
    },
    {
      icon: <IconClock className="w-6 h-6" />,
      title: 'Support Hours',
      details: '24/7 - We\'re always here to help',
      color: 'primary',
    },
  ];

  const socialLinks = [
    { 
      icon: <IconFacebook className="w-5 h-5" />, 
      url: social.facebook || '#', 
      label: 'Facebook', 
      color: '#1877f2' 
    },
    { 
      icon: <IconTwitter className="w-5 h-5" />, 
      url: social.twitter || '#', 
      label: 'Twitter', 
      color: '#1da1f2' 
    },
    { 
      icon: <IconInstagram className="w-5 h-5" />, 
      url: social.instagram || '#', 
      label: 'Instagram', 
      color: '#e4405f' 
    },
    { 
      icon: <IconLinkedin className="w-5 h-5" />, 
      url: social.linkedin || '#', 
      label: 'LinkedIn', 
      color: '#0a66c2' 
    },
    { 
      icon: <IconYoutube className="w-5 h-5" />, 
      url: social.youtube || '#', 
      label: 'YouTube', 
      color: '#ff0000' 
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="space-y-6"
    >
      {/* Contact Information */}
      <div className="glass rounded-2xl p-6 border border-glass-border">
        <h2 className="text-xl font-bold text-text-primary mb-4">Contact Information</h2>
        <p className="text-text-secondary text-sm mb-6">
          Reach out to us through any of these channels.
        </p>

        <div className="space-y-4">
          {infoItems.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target={item.link?.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="flex items-start gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors group"
            >
              <div className={`
                w-10 h-10 rounded-lg flex items-center justify-center shrink-0
                bg-${item.color}-400/10 text-${item.color}-400
                group-hover:scale-110 transition-transform duration-300
              `}>
                {item.icon}
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">{item.title}</p>
                <p className="text-sm text-text-secondary">{item.details}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Social Media */}
      <div className="glass rounded-2xl p-6 border border-glass-border">
        <h3 className="text-sm font-semibold text-text-primary mb-4">Follow Us</h3>
        <div className="flex flex-wrap gap-3">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 glass px-4 py-2 rounded-lg hover:bg-white/10 transition-colors group"
              aria-label={social.label}
            >
              <span className="text-text-secondary group-hover:text-primary-400 transition-colors" style={{ color: social.color }}>
                {social.icon}
              </span>
              <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                {social.label}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Trust Badge */}
      <div className="glass rounded-2xl p-6 border border-glass-border bg-secondary-400/5">
        <div className="flex items-center gap-3">
          <div className="text-3xl">🛡️</div>
          <div>
            <p className="text-sm font-semibold text-text-primary">100% Secure</p>
            <p className="text-xs text-text-secondary">
              Your information is safe and encrypted
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactInfo;