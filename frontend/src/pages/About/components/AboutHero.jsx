// src/pages/About/components/AboutHero.jsx
import React from "react";
import { motion } from "framer-motion";
import { Container } from "../../../components/common/Container";
import { Shield, Award, Users, Globe } from "lucide-react";

const AboutHero = () => {
  const stats = [
    {
      icon: <Users className="w-5 h-5" />,
      value: "10,000+",
      label: "Travelers Served",
    },
    { icon: <Globe className="w-5 h-5" />, value: "50+", label: "Countries" },
    {
      icon: <Shield className="w-5 h-5" />,
      value: "98%",
      label: "Success Rate",
    },
    { icon: <Award className="w-5 h-5" />, value: "4.9", label: "Rating" },
  ];

  return (
    <div className="relative py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-background-primary to-background-secondary" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-400/30 to-transparent" />
      </div>

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Icon with Pin on Kenya */}
          <div className="text-7xl mb-6 relative inline-block">
            <span>🌍</span>
            
            {/* Pulsing ring behind the pin */}
            <motion.div
              className="absolute rounded-full bg-red-500/20"
              style={{
                top: "7%",
                left: "35%",
                transform: "translate(-50%, -50%)",
                width: "60px",
                height: "60px",
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            
            {/* Pin with Heart */}
            <motion.div
              className="absolute"
              style={{
                top: "-25%",
                left: "45%",
                transform: "translate(-50%, -50%)",
              }}
              animate={{
                y: [0, -10, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="relative">
                <span className="text-3xl drop-shadow-lg">📍</span>

              </div>
            </motion.div>
          </div>

          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Making Kenya Accessible
            <span className="gradient-text block">to the World</span>
          </motion.h1>

          <motion.p 
            className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            We're on a mission to simplify travel to Kenya by providing fast,
            secure, and reliable eTA application services to travelers
            worldwide.
          </motion.p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (index + 1) }}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
                className="glass rounded-xl p-4 border border-glass-border hover:border-primary-400/50 transition-colors"
              >
                <div className="flex items-center justify-center gap-2 text-primary-400 mb-1">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-text-primary">
                  {stat.value}
                </div>
                <div className="text-xs text-text-secondary">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </div>
  );
};

export default AboutHero;