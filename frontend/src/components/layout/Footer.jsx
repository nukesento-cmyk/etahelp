// src/components/common/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  IconFacebook, 
  IconTwitter, 
  IconInstagram, 
  IconYoutube, 
  IconMail, 
  IconPhone, 
  IconMapPin 
} from '../icons';
import { navItems } from '../../config/navItems';
import { branding } from '../../config/theme';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-amber-50/80 to-white border-t border-amber-200/30">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
              <span className="text-3xl">{branding.logo.icon}</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-500">
                {branding.logo.text}
              </span>
            </Link>
            <p className="text-gray-600 text-sm">
              {branding.company.tagline}
            </p>
            <div className="flex items-center gap-4">
              <a 
                href={branding.social.facebook} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-500 hover:text-amber-600 transition-colors duration-300 hover:scale-110 transform"
              >
                <IconFacebook size={20} />
              </a>
              <a 
                href={branding.social.twitter} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-amber-600 transition-colors duration-300 hover:scale-110 transform"
              >
                <IconTwitter size={20} />
              </a>
              <a 
                href={branding.social.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-amber-600 transition-colors duration-300 hover:scale-110 transform"
              >
                <IconInstagram size={20} />
              </a>
              <a 
                href={branding.social.youtube} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-amber-600 transition-colors duration-300 hover:scale-110 transform"
              >
                <IconYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          {navItems.footer.columns.map((column, index) => (
            <div key={index} className="space-y-4">
              <h4 className="font-semibold text-gray-800">{column.title}</h4>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-gray-600 hover:text-amber-600 transition-colors duration-300 text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="mt-8 pt-8 border-t border-amber-200/30">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <IconMapPin size={16} className="text-amber-500" />
              <span>{branding.company.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <IconMail size={16} className="text-amber-500" />
              <a href={`mailto:${branding.company.email}`} className="hover:text-amber-600 transition-colors duration-300">
                {branding.company.email}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <IconPhone size={16} className="text-amber-500" />
              <a href={`tel:${branding.company.phone}`} className="hover:text-amber-600 transition-colors duration-300">
                {branding.company.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Copyright with Decorative Element */}
        <div className="mt-8 pt-8 border-t border-amber-200/30 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-lg">🦁</span>
            <span className="text-gray-400 text-sm">|</span>
            <span className="text-lg">🌅</span>
            <span className="text-gray-400 text-sm">|</span>
            <span className="text-lg">🌿</span>
          </div>
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} {branding.company.name}. All rights reserved.
          </p>
          <p className="text-gray-400 text-xs mt-1">
            Your trusted partner for Kenya eTA applications
          </p>
        </div>
      </div>
    </footer>
  );
};