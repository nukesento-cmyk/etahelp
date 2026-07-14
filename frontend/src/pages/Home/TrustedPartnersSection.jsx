// src/pages/Home/TrustedPartnersSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../components/common/Container';
import PartnerLogo from './components/PartnerLogo';
import { 
  IconGlobe, 
  IconPlane, 
  IconHome, 
  IconStar, 
  IconBuilding,
  IconMapPin 
} from '../../components/icons';

const TrustedPartnersSection = () => {
  const partners = [
    { 
      name: 'Kenya Tourism Board', 
      icon: IconGlobe,
      iconColor: 'text-green-400',
      bgColor: 'bg-green-500/10',
      url: '#' 
    },
    { 
      name: 'Travel Association of Kenya', 
      icon: IconMapPin,
      iconColor: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      url: '#' 
    },
    { 
      name: 'IATA Travel Agent', 
      icon: IconPlane,
      iconColor: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
      url: '#' 
    },
    { 
      name: 'TripAdvisor', 
      icon: IconStar,
      iconColor: 'text-yellow-400',
      bgColor: 'bg-yellow-500/10',
      url: '#' 
    },
    { 
      name: 'Booking.com', 
      icon: IconHome,
      iconColor: 'text-indigo-400',
      bgColor: 'bg-indigo-500/10',
      url: '#' 
    },
    { 
      name: 'Expedia', 
      icon: IconBuilding,
      iconColor: 'text-red-400',
      bgColor: 'bg-red-500/10',
      url: '#' 
    },
  ];

  return (
    <section className="py-16 relative overflow-hidden">
      {/* Savannah Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-amber-900/30 via-transparent to-amber-900/20" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-20 -left-20 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-20 -right-20 w-80 h-80 bg-orange-400/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 12, repeat: Infinity, delay: 2 }}
        />
        
        {/* Floating Safari Elements */}
        <motion.div
          className="absolute top-10 left-1/4 text-3xl opacity-10"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          ☀️
        </motion.div>
        <motion.div
          className="absolute bottom-10 right-1/3 text-2xl opacity-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity, delay: 1 }}
        >
          🌿
        </motion.div>
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/20 rounded-full px-4 py-2 mb-4 backdrop-blur-sm">
            <span className="text-amber-300 text-sm uppercase tracking-wider">Trusted Partners</span>
          </div>
          <p className="text-amber-200/80 text-sm uppercase tracking-wider">
            Trusted by leading travel partners
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-12"
        >
          {partners.map((partner, index) => (
            <PartnerLogo key={index} {...partner} index={index} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default TrustedPartnersSection;