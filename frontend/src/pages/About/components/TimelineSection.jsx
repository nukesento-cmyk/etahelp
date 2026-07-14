// src/pages/About/components/TimelineSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../../components/common/Container';
import { Calendar, Rocket, Users, Globe, Award, TrendingUp } from 'lucide-react';

const TimelineSection = () => {
  const timeline = [
    {
      year: '2019',
      title: 'Founded',
      description: 'eTAhelp was founded with a vision to simplify travel to Kenya.',
      icon: <Rocket className="w-6 h-6" />,
      color: 'primary',
    },
    {
      year: '2020',
      title: 'First 1000 Travelers',
      description: 'Reached 1,000 successful eTA applications in our first year.',
      icon: <Users className="w-6 h-6" />,
      color: 'secondary',
    },
    {
      year: '2021',
      title: 'Expanded Globally',
      description: 'Expanded services to 50+ countries worldwide.',
      icon: <Globe className="w-6 h-6" />,
      color: 'accent',
    },
    {
      year: '2022',
      title: 'Partner Program Launch',
      description: 'Launched our partner program for travel agencies and tour operators.',
      icon: <Users className="w-6 h-6" />,
      color: 'primary',
    },
    {
      year: '2023',
      title: '10,000 Applications',
      description: 'Processed over 10,000 eTA applications with 98% approval rate.',
      icon: <Award className="w-6 h-6" />,
      color: 'secondary',
    },
    {
      year: '2024',
      title: 'M-Pesa Integration',
      description: 'Added M-Pesa payment option for Kenyan travelers.',
      icon: <TrendingUp className="w-6 h-6" />,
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
          <span className="text-primary-400 font-medium text-sm uppercase tracking-wider">Our Journey</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Our Story
          </h2>
          <p className="text-text-secondary text-lg">
            From a simple idea to a trusted platform serving thousands of travelers.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-glass-border hidden md:block">
            <div className="h-full w-full bg-gradient-to-b from-primary-400 via-secondary-400 to-accent-300" />
          </div>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`flex flex-col md:flex-row items-center gap-4 md:gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Year Badge - Desktop */}
                <div className="hidden md:flex items-center justify-center w-1/3">
                  <div className="glass px-4 py-2 rounded-full border border-glass-border">
                    <span className="text-sm font-bold text-primary-400">{item.year}</span>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="relative z-10 flex-shrink-0">
                  <div className={`
                    w-14 h-14 rounded-full flex items-center justify-center
                    bg-${item.color}-400/20 text-${item.color}-400
                    border-2 border-glass-border
                  `}>
                    {item.icon}
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 glass rounded-xl p-6 border border-glass-border hover:border-primary-400/30 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="md:hidden text-sm font-bold text-primary-400">{item.year}</span>
                    <h3 className="text-lg font-semibold text-text-primary">{item.title}</h3>
                  </div>
                  <p className="text-text-secondary text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default TimelineSection;