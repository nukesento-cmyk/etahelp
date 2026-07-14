// src/pages/About/components/ValuesSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../../components/common/Container';
import { 
  Shield, 
  Zap, 
  Users, 
  Globe, 
  Heart, 
  Star,
  Lock,
  Clock
} from 'lucide-react';

const ValuesSection = () => {
  const values = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Trust',
      description: 'We build trust through transparency and reliability in every application.',
      color: 'primary',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Speed',
      description: 'Fast processing times with efficient handling of every application.',
      color: 'secondary',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Partnership',
      description: 'We grow together with our partners and clients.',
      color: 'accent',
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Accessibility',
      description: 'Making Kenya accessible to travelers from all corners of the world.',
      color: 'primary',
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Customer First',
      description: 'Your satisfaction and experience are at the heart of everything we do.',
      color: 'secondary',
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Security',
      description: 'Bank-grade security for all your personal and payment information.',
      color: 'accent',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background-secondary/50 border-y border-glass-border">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-secondary-400 font-medium text-sm uppercase tracking-wider">Our Values</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            What Drives Us
          </h2>
          <p className="text-text-secondary text-lg">
            These core values guide our decisions and shape our culture.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="glass rounded-xl p-6 border border-glass-border hover:border-primary-400/30 transition-all duration-300 group"
            >
              <div className={`
                w-12 h-12 rounded-lg flex items-center justify-center mb-3
                bg-${value.color}-400/10 text-${value.color}-400
                group-hover:scale-110 transition-transform duration-300
              `}>
                {value.icon}
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-1">{value.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ValuesSection;