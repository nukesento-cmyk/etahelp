// src/pages/FAQ/components/FAQContact.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../../../components/common/Button';
import { Mail, Phone, MessageCircle, ArrowRight } from 'lucide-react';

const FAQContact = () => {
  const contactOptions = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email Us',
      description: 'Get a response within 24 hours',
      action: 'Send Email',
      link: '/contact',
      color: 'primary',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Call Us',
      description: 'Speak with our support team',
      action: 'Call Now',
      link: 'tel:+254700000000',
      color: 'secondary',
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: 'Live Chat',
      description: 'Chat with an agent instantly',
      action: 'Start Chat',
      link: '/contact',
      color: 'accent',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3 }}
      className="mt-12 pt-8 border-t border-glass-border"
    >
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-text-primary mb-2">
          Still Have Questions?
        </h3>
        <p className="text-text-secondary">
          Our support team is here to help you with any questions or concerns.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {contactOptions.map((option, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-xl p-6 border border-glass-border text-center hover:border-primary-400/30 transition-all duration-300 group"
          >
            <div className={`
              w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-3
              bg-${option.color}-400/10 text-${option.color}-400
              group-hover:scale-110 transition-transform duration-300
            `}>
              {option.icon}
            </div>
            <h4 className="text-lg font-semibold text-text-primary">{option.title}</h4>
            <p className="text-sm text-text-secondary mb-4">{option.description}</p>
            <Link to={option.link}>
              <Button
                variant={option.color === 'primary' ? 'primary' : option.color === 'secondary' ? 'success' : 'secondary'}
                size="sm"
                fullWidth
                icon={<ArrowRight className="w-4 h-4" />}
              >
                {option.action}
              </Button>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default FAQContact;