// src/pages/Partner/PartnerPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import {
  IconArrowRight,
  IconUsers,
  IconDollarSign,
  IconSettings,
  IconShield,
  IconZap,
  IconGlobe,
  IconHeart
} from '../../components/icons';

const PartnerPage = () => {
  const benefits = [
    {
      icon: <IconShield className="w-8 h-8" />,
      title: 'White-Label Solution',
      description: 'Brand our service as your own with seamless integration.',
      color: 'primary',
    },
    {
      icon: <IconDollarSign className="w-8 h-8" />,
      title: 'Earn Commission',
      description: 'Up to 20% commission on each application with monthly payouts.',
      color: 'secondary',
    },
    {
      icon: <IconUsers className="w-8 h-8" />,
      title: 'Advanced Dashboard',
      description: 'Track applications in real-time with client management tools.',
      color: 'accent',
    },
    {
      icon: <IconZap className="w-8 h-8" />,
      title: 'API Access',
      description: 'Integrate with your booking system for automated submissions.',
      color: 'primary',
    },
    {
      icon: <IconShield className="w-8 h-8" />,
      title: 'Secure & Reliable',
      description: 'Stripe & M-Pesa integration trusted by 50+ agencies.',
      color: 'secondary',
    },
    {
      icon: <IconHeart className="w-8 h-8" />,
      title: 'Dedicated Support',
      description: 'Priority support with a dedicated account manager.',
      color: 'accent',
    },
    {
      icon: <IconGlobe className="w-8 h-8" />,
      title: 'Global Reach',
      description: 'Serve international clients with multi-language support.',
      color: 'primary',
    },
    {
      icon: <IconSettings className="w-8 h-8" />,
      title: 'Marketing Tools',
      description: 'Co-marketing opportunities and lead generation support.',
      color: 'secondary',
    },
  ];

  return (
    <>
      <MetaTags page="partner" />

      <div className="min-h-screen bg-background-primary">
        {/* Hero Section */}
        <div className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-background-primary to-background-secondary" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-500/5 rounded-full blur-3xl" />
          </div>

          <Container className="relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-4xl mx-auto"
            >
              <div className="text-6xl mb-4">🤝</div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Become an eTAhelp
                <span className="gradient-text block">Partner</span>
              </h1>
              <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-8">
                Grow your travel business with our white-label eTA service. 
                Competitive commissions and dedicated support.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
                <Link to="/partner/apply">
                  <Button variant="primary" size="lg" icon={<IconArrowRight className="w-5 h-5" />}>
                    Apply Now
                  </Button>
                </Link>
                <Button variant="secondary" size="lg">
                  Learn More ↓
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-text-secondary">
                <div className="glass px-4 py-2 rounded-full border border-glass-border">
                  <span className="font-semibold text-text-primary">50+</span> Partners
                </div>
                <div className="glass px-4 py-2 rounded-full border border-glass-border">
                  <span className="font-semibold text-text-primary">10,000+</span> Applications
                </div>
                <div className="glass px-4 py-2 rounded-full border border-glass-border">
                  <span className="font-semibold text-text-primary">98%</span> Satisfaction
                </div>
              </div>
            </motion.div>
          </Container>
        </div>

        {/* Benefits Section */}
        <section className="py-16 md:py-24">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">Benefits</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
                Why Become a Partner?
              </h2>
              <p className="text-text-secondary text-lg">
                Join our partner program and unlock these exclusive benefits.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="glass rounded-xl p-6 border border-glass-border hover:border-primary-400/30 transition-all duration-300 group"
                >
                  <div className={`
                    w-14 h-14 rounded-xl flex items-center justify-center mb-4
                    bg-${benefit.color}-400/10 text-${benefit.color}-400
                    group-hover:scale-110 transition-transform duration-300
                  `}>
                    {benefit.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">{benefit.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* CTA Section */}
        <section className="py-16 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-900/20 via-secondary-900/20 to-accent-900/20" />
          </div>
          <Container className="relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 md:p-12 lg:p-16 border border-glass-border max-w-4xl mx-auto text-center"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Partner with Us?
                <span className="gradient-text block">Grow Your Business</span>
              </h2>
              <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
                Join our network of trusted partners and start earning today.
              </p>
              <Link to="/partner/apply">
                <Button variant="primary" size="lg" icon={<IconArrowRight className="w-5 h-5" />}>
                  Apply Now
                </Button>
              </Link>
            </motion.div>
          </Container>
        </section>
      </div>
    </>
  );
};

export default PartnerPage;