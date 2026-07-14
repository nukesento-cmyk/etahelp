// src/pages/About/components/TeamSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../../../components/common/Container';
import {
  IconMail,
  IconLinkedin,
  IconTwitter,
  IconGithub
} from '../../../components/icons';

const TeamSection = () => {
  const team = [
    {
      name: 'Moses Gathigi',
      role: 'CEO & Founder',
      bio: '15 years in travel industry with a passion for making Kenya accessible.',
      avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=F59E0B&color=fff&size=120',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'mosehgathigi@etahelp.co.ke',
      },
    },
    {
      name: 'Frank Micah',
      role: 'Co-Founder',
      bio: 'Former immigration officer with deep knowledge of visa and eTA processes.',
      avatar: 'https://ui-avatars.com/api/?name=Jane+Smith&background=4ADE80&color=fff&size=120',
      social: {
        linkedin: '#',
        twitter: 'x.com/nukestash',
        email: 'jane@etahelp.co.ke',
      },
    },
    {
      name: 'Cynthia Wanjiru',
      role: 'Market Lead',
      bio: 'Full-stack developer passionate about creating seamless user experiences.',
      avatar: 'https://ui-avatars.com/api/?name=Michael+Johnson&background=60A5FA&color=fff&size=120',
      social: {
        linkedin: '#',
        github: '#',
        twitter: '#',
        email: 'michael@etahelp.co.ke',
      },
    },
    {
      name: 'Sarah Wilson',
      role: 'Customer Success',
      bio: 'Travel enthusiast dedicated to helping travelers have the best experience.',
      avatar: 'https://ui-avatars.com/api/?name=Sarah+Wilson&background=F97316&color=fff&size=120',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'sarah@etahelp.co.ke',
      },
    },
    {
      name: 'David Ochieng',
      role: 'Partner Relations',
      bio: 'Building strong relationships with travel partners across Kenya.',
      avatar: 'https://ui-avatars.com/api/?name=David+Ochieng&background=22D3EE&color=fff&size=120',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'david@etahelp.co.ke',
      },
    },
    {
      name: 'Grace Kimathi',
      role: 'Marketing Manager',
      bio: 'Creative marketer with a passion for travel and storytelling.',
      avatar: 'https://ui-avatars.com/api/?name=Grace+Kimathi&background=8B5CF6&color=fff&size=120',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'grace@etahelp.co.ke',
      },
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
          <span className="text-secondary-400 font-medium text-sm uppercase tracking-wider">Our Team</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Meet the Team Behind eTAhelp
          </h2>
          <p className="text-text-secondary text-lg">
            A passionate team dedicated to making your Kenya travel experience seamless.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="glass rounded-xl p-6 border border-glass-border hover:border-primary-400/30 transition-all duration-300 group text-center"
            >
              <img
                src={member.avatar}
                alt={member.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 border-2 border-glass-border group-hover:border-primary-400/50 transition-colors"
              />
              <h3 className="text-lg font-semibold text-text-primary">{member.name}</h3>
              <p className="text-sm text-primary-400 mb-2">{member.role}</p>
              <p className="text-sm text-text-secondary mb-4">{member.bio}</p>
              <div className="flex items-center justify-center gap-3">
                {member.social.linkedin && (
                  <a href={member.social.linkedin} className="text-text-secondary hover:text-primary-400 transition-colors">
                    <IconLinkedin className="w-5 h-5" />
                  </a>
                )}
                {member.social.twitter && (
                  <a href={member.social.twitter} className="text-text-secondary hover:text-primary-400 transition-colors">
                    <IconTwitter className="w-5 h-5" />
                  </a>
                )}
                {member.social.github && (
                  <a href={member.social.github} className="text-text-secondary hover:text-primary-400 transition-colors">
                    <IconGithub className="w-5 h-5" />
                  </a>
                )}
                {member.social.email && (
                  <a href={`mailto:${member.social.email}`} className="text-text-secondary hover:text-primary-400 transition-colors">
                    <IconMail className="w-5 h-5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default TeamSection;