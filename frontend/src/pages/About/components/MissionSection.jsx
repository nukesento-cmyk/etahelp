// src/pages/About/components/MissionSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../../components/common/Container';
import { Target, Heart, Lightbulb, Users } from 'lucide-react';

const MissionSection = () => {
  const cards = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Our Mission',
      description: 'To simplify the Kenya eTA application process, making it accessible, fast, and reliable for every traveler.',
      color: 'primary',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Our Values',
      description: 'Integrity, transparency, and customer-centricity guide everything we do.',
      color: 'secondary',
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Our Vision',
      description: 'To become Africa\'s leading travel technology platform, connecting the world to Kenya.',
      color: 'accent',
    },
  ];

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">Who We Are</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Our Mission & Values
          </h2>
          <p className="text-text-secondary text-lg">
            We're dedicated to making your Kenya travel experience seamless from start to finish.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-xl p-8 border border-glass-border hover:border-primary-400/30 transition-all duration-300 group"
            >
              <div className={`
                w-16 h-16 rounded-xl flex items-center justify-center mb-4
                bg-${card.color}-400/10 text-${card.color}-400
                group-hover:scale-110 transition-transform duration-300
              `}>
                {card.icon}
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">{card.title}</h3>
              <p className="text-text-secondary leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default MissionSection;