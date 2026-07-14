// src/pages/Contact/components/ContactFAQs.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Container } from '../../../components/common/Container';
import { Button } from '../../../components/common/Button';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

const ContactFAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How long does it take to get a response?',
      answer: 'We typically respond to all inquiries within 24 hours during business days. For urgent matters, please call our support line.'
    },
    {
      question: 'What information should I include in my message?',
      answer: 'Please include your full name, email address, order reference (if applicable), and a detailed description of your inquiry or issue.'
    },
    {
      question: 'Can I get help with my eTA application?',
      answer: 'Absolutely! Our support team is well-versed in the eTA application process and can guide you through any questions or issues.'
    },
    {
      question: 'Is there a phone number I can call?',
      answer: 'Yes, you can reach us at +254 700 000 000. Our support lines are open 24/7 for your convenience.'
    },
    {
      question: 'What if my application is rejected?',
      answer: 'If your application is rejected, our team will help you understand the reason and guide you through the reapplication process.'
    },
    {
      question: 'Do you offer support in other languages?',
      answer: 'Yes, we provide support in English, French, and Swahili. Additional languages may be available upon request.'
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-background-secondary/50 border-y border-glass-border">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">FAQs</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-text-secondary text-lg">
            Find quick answers to common questions about contacting us.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="glass rounded-xl border border-glass-border overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-base font-medium text-text-primary">
                  {faq.question}
                </span>
                <span className="text-text-secondary shrink-0 ml-4">
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </span>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5">
                      <p className="text-text-secondary leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-8"
        >
          <p className="text-text-secondary text-sm">
            Still have questions? 
            <Link to="/faq" className="text-primary-400 hover:text-primary-300 transition-colors ml-1">
              Visit our full FAQ page
              <ArrowRight className="inline-block w-4 h-4 ml-1" />
            </Link>
          </p>
        </motion.div>
      </Container>
    </section>
  );
};

export default ContactFAQs;