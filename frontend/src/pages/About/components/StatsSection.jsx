// src/pages/About/components/StatsSection.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../../components/common/Container';
import { Users, FileText, Award, Clock, Globe, Star } from 'lucide-react';

const AnimatedCounter = ({ target, suffix = '', prefix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, duration, isVisible]);

  return (
    <span ref={countRef}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
};

const StatsSection = () => {
  const stats = [
    {
      icon: <Users className="w-8 h-8" />,
      target: 10000,
      label: 'Applications Processed',
      suffix: '+',
      color: 'primary',
    },
    {
      icon: <Globe className="w-8 h-8" />,
      target: 50,
      label: 'Partner Countries',
      suffix: '+',
      color: 'secondary',
    },
    {
      icon: <Award className="w-8 h-8" />,
      target: 98,
      label: 'Satisfaction Rate',
      suffix: '%',
      color: 'accent',
    },
    {
      icon: <Clock className="w-8 h-8" />,
      target: 24,
      label: 'Hour Processing',
      suffix: 'hrs',
      color: 'primary',
    },
    {
      icon: <Star className="w-8 h-8" />,
      target: 4.9,
      label: 'Average Rating',
      prefix: '',
      suffix: '/5',
      color: 'secondary',
    },
    {
      icon: <FileText className="w-8 h-8" />,
      target: 1000,
      label: 'Active Partners',
      suffix: '+',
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
          <span className="text-accent-300 font-medium text-sm uppercase tracking-wider">By The Numbers</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Our Impact in Numbers
          </h2>
          <p className="text-text-secondary text-lg">
            Every number represents a traveler we've helped on their journey to Kenya.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="glass rounded-xl p-6 border border-glass-border text-center hover:border-primary-400/30 transition-all duration-300"
            >
              <div className={`
                w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-3
                bg-${stat.color}-400/10 text-${stat.color}-400
              `}>
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold text-text-primary">
                <AnimatedCounter 
                  target={stat.target} 
                  suffix={stat.suffix || ''}
                  prefix={stat.prefix || ''}
                />
              </div>
              <div className="text-sm text-text-secondary mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default StatsSection;