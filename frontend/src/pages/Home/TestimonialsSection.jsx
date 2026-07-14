// src/pages/Home/TestimonialsSection.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Container } from '../../components/common/Container';
import TestimonialCard from './components/TestimonialCard';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      location: 'United Kingdom',
      avatar: 'https://ui-avatars.com/api/?name=Sarah+Mitchell&background=F59E0B&color=fff&size=80',
      rating: 5,
      text: 'eTAhelp made the process incredibly smooth. I got my eTA in less than 48 hours! The support team was very helpful throughout.',
      date: 'December 2024',
      verified: true,
    },
    {
      id: 2,
      name: 'David Ochieng',
      location: 'Kenya',
      avatar: 'https://ui-avatars.com/api/?name=David+Ochieng&background=4ADE80&color=fff&size=80',
      rating: 5,
      text: 'As a travel agent, I trust eTAhelp for all my clients\' Kenya trips. The M-Pesa payment option makes it so convenient for local clients.',
      date: 'January 2025',
      verified: true,
    },
    {
      id: 3,
      name: 'Grace Kimathi',
      location: 'Kenya',
      avatar: 'https://ui-avatars.com/api/?name=Grace+Kimathi&background=60A5FA&color=fff&size=80',
      rating: 5,
      text: 'The M-Pesa payment option made it so convenient. Highly recommend eTAhelp to anyone traveling to Kenya!',
      date: 'November 2024',
      verified: true,
    },
    {
      id: 4,
      name: 'Michael Reynolds',
      location: 'United States',
      avatar: 'https://ui-avatars.com/api/?name=Michael+Reynolds&background=F97316&color=fff&size=80',
      rating: 4,
      text: 'I was nervous about the eTA process, but eTAhelp guided me every step of the way. Very professional service.',
      date: 'October 2024',
      verified: true,
    },
    {
      id: 5,
      name: 'Anna Kowalski',
      location: 'Poland',
      avatar: 'https://ui-avatars.com/api/?name=Anna+Kowalski&background=22D3EE&color=fff&size=80',
      rating: 5,
      text: 'Amazing service! Got my Kenya eTA in just 24 hours. The online application was straightforward and the support was excellent.',
      date: 'September 2024',
      verified: true,
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.ceil(testimonials.length / 3));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.ceil(testimonials.length / 3)) % Math.ceil(testimonials.length / 3));
  };

  const getVisibleTestimonials = () => {
    const itemsPerPage = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
    const start = currentIndex * itemsPerPage;
    const end = start + itemsPerPage;
    return testimonials.slice(start, end);
  };

  const [visibleTestimonials, setVisibleTestimonials] = useState(getVisibleTestimonials());

  useEffect(() => {
    const handleResize = () => {
      setVisibleTestimonials(getVisibleTestimonials());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentIndex]);

  return (
    <section className="section-padding relative overflow-hidden">
      <Container>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-accent-300 font-medium text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            What Our
            <span className="gradient-text block">Travelers Say</span>
          </h2>
          <p className="text-text-secondary text-lg">
            Join thousands of satisfied travelers who trusted us with their Kenya eTA.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleTestimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
              >
                <TestimonialCard {...testimonial} />
              </motion.div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-6 
              p-2 rounded-full glass hover:bg-white/10 transition-colors
              disabled:opacity-50"
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-6
              p-2 rounded-full glass hover:bg-white/10 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: Math.ceil(testimonials.length / 3) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`
                h-2 rounded-full transition-all duration-300
                ${currentIndex === index ? 'w-8 bg-primary-400' : 'w-2 bg-text-secondary/30 hover:bg-text-secondary/50'}
              `}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default TestimonialsSection;