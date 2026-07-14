// src/pages/Home/HeroSection.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Clock, Users } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Container } from '../../components/common/Container';

const HeroSection = () => {
  const [applicationsCount, setApplicationsCount] = useState(12456);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Animate counter
    const interval = setInterval(() => {
      setApplicationsCount(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { icon: <Users className="w-5 h-5" />, value: applicationsCount.toLocaleString(), label: 'Applications Processed' },
    { icon: <Shield className="w-5 h-5" />, value: '98%', label: 'Approval Rate' },
    { icon: <Clock className="w-5 h-5" />, value: '24/7', label: 'Support Available' },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Savannah Background Image from Unsplash */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Overlay Gradient - Darker for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-primary-900/40" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-300/5 rounded-full blur-3xl" />
        
        {/* Floating Safari Elements */}
        <motion.div
          className="absolute top-1/4 right-10 text-6xl opacity-30"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          🦁
        </motion.div>
        <motion.div
          className="absolute bottom-1/4 left-10 text-5xl opacity-30"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 7, repeat: Infinity, delay: 1 }}
        >
          🦒
        </motion.div>
        <motion.div
          className="absolute top-1/3 left-1/3 text-4xl opacity-20"
          animate={{ x: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        >
          🌅
        </motion.div>
        <motion.div
          className="absolute bottom-1/3 right-1/4 text-5xl opacity-25"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 9, repeat: Infinity, delay: 3 }}
        >
          🌳
        </motion.div>
        <motion.div
          className="absolute top-2/3 left-1/4 text-4xl opacity-20"
          animate={{ x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1.5 }}
        >
          ☀️
        </motion.div>
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/30 rounded-full px-4 py-2 mb-6 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
              </span>
              <span className="text-sm text-amber-300 font-medium">Trusted by 10,000+ Travelers</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white">
              Apply for Kenya eTA
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                Online — Fast & Easy
              </span>
            </h1>

            <p className="text-lg text-amber-50/80 mb-8 max-w-lg backdrop-blur-sm p-4 rounded-lg bg-black/20">
              Get your Kenya eTA approved in as little as 24 hours. Secure, reliable, 
              and trusted by thousands of travelers worldwide.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link to="/apply">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="w-5 h-5" />}
                  className="group bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-lg shadow-amber-500/30"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  Apply Now
                  <ArrowRight className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
                </Button>
              </Link>
              <Link to="/track">
                <Button 
                  variant="secondary" 
                  size="lg"
                  className="bg-white/10 backdrop-blur-sm text-white border-white/20 hover:bg-white/20"
                >
                  Track Application
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3 bg-black/20 backdrop-blur-sm p-3 rounded-xl"
                >
                  <div className="p-2 rounded-lg bg-amber-400/20 text-amber-400">
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-amber-200/80">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Interactive Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="relative"
          >
            <div className="glass rounded-2xl p-8 border border-white/20 shadow-2xl backdrop-blur-xl bg-white/10">
              <div className="text-center mb-6">
                <div className="text-5xl mb-2">✈️</div>
                <h3 className="text-xl font-bold text-white">Ready to Travel?</h3>
                <p className="text-amber-200/80 text-sm">Start your Kenya adventure today</p>
              </div>

              {/* Quick Stats Cards */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-black/20 backdrop-blur-sm rounded-lg p-4 text-center border border-white/10">
                  <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">24-72</div>
                  <div className="text-xs text-amber-200/80">Hours Processing</div>
                </div>
                <div className="bg-black/20 backdrop-blur-sm rounded-lg p-4 text-center border border-white/10">
                  <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">90</div>
                  <div className="text-xs text-amber-200/80">Days Validity</div>
                </div>
              </div>

              {/* Application Preview */}
              <div className="bg-black/20 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-amber-200/80">Application Status</span>
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full border border-green-500/30">Live</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-amber-200/80">Progress</span>
                    <span className="text-white font-medium">65%</span>
                  </div>
                  <div className="w-full bg-black/30 rounded-full h-2">
                    <div className="bg-gradient-to-r from-amber-400 to-orange-500 h-2 rounded-full w-[65%] animate-pulse-slow" />
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center justify-center gap-4 mt-6">
                <div className="flex items-center gap-2 text-xs text-amber-200/80">
                  <Shield className="w-4 h-4 text-amber-400" />
                  <span>SSL Secure</span>
                </div>
                <div className="w-px h-4 bg-white/20" />
                <div className="flex items-center gap-2 text-xs text-amber-200/80">
                  <span>💳</span>
                  <span>Stripe</span>
                </div>
                <div className="w-px h-4 bg-white/20" />
                <div className="flex items-center gap-2 text-xs text-amber-200/80">
                  <span>📱</span>
                  <span>M-Pesa</span>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              className="absolute -top-4 -right-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🌟 Popular
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;