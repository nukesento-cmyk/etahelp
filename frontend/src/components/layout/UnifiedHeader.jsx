// src/components/layout/UnifiedHeader.jsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { MobileNav } from '../navigation/MobileNav';
import { TabletNav } from '../navigation/TabletNav';
import { DesktopNav } from '../navigation/DesktopNav';
import { IconMenu } from '../icons';
import { deviceColors } from '../../config/deviceColors';

export const UnifiedHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState('ocean'); // ocean, sunset, forest, galaxy, neon
  const location = useLocation();
  
  const isMobile = useMediaQuery('(max-width: 640px)');
  const isTablet = useMediaQuery('(min-width: 641px) and (max-width: 1024px)');
  const isDesktop = useMediaQuery('(min-width: 1025px)');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dynamic header background based on device and scroll
  const getHeaderStyle = () => {
    if (isDesktop) {
      return isScrolled 
        ? 'bg-gray-900/95 backdrop-blur-xl shadow-2xl'
        : 'bg-transparent';
    }
    if (isTablet) {
      return 'bg-gradient-to-r from-indigo-900/90 via-purple-900/90 to-pink-900/90 backdrop-blur-xl';
    }
    if (isMobile) {
      return isScrolled
        ? 'bg-gradient-to-r from-purple-900/95 via-pink-900/95 to-rose-900/95 backdrop-blur-xl shadow-2xl'
        : 'bg-gradient-to-r from-purple-900/80 via-pink-900/80 to-rose-900/80 backdrop-blur-sm';
    }
  };

  return (
    <>
      <header className={`
        fixed top-0 left-0 right-0 z-50
        transition-all duration-500
        ${getHeaderStyle()}
        border-b border-white/5
      `}>
        <div className="container-custom px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <span className="text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                🚀
              </span>
              <span className={`
                text-2xl font-bold transition-all duration-300
                ${isDesktop && isScrolled ? 'text-white' : 'text-white'}
                bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent
                group-hover:from-blue-300 group-hover:via-purple-300 group-hover:to-pink-300
              `}>
                AppName
              </span>
            </Link>

            {/* Desktop Navigation */}
            {isDesktop && <DesktopNav />}

            {/* Tablet/Desktop Right Actions */}
            <div className="flex items-center gap-3">
              {/* Theme switcher (visible on all devices) */}
              <div className="flex gap-1">
                {['🌊', '🌅', '🌲', '🌌', '💫'].map((emoji, index) => (
                  <button
                    key={index}
                    onClick={() => setTheme(['ocean', 'sunset', 'forest', 'galaxy', 'neon'][index])}
                    className={`
                      w-8 h-8 rounded-full transition-all duration-300
                      hover:scale-125 hover:rotate-12
                      ${theme === ['ocean', 'sunset', 'forest', 'galaxy', 'neon'][index] 
                        ? 'ring-2 ring-white shadow-lg scale-110' 
                        : 'opacity-50 hover:opacity-100'
                      }
                    `}
                  >
                    {emoji}
                  </button>
                ))}
              </div>

              {/* Mobile Menu Button */}
              {isMobile && (
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className={`
                    p-3 rounded-xl transition-all duration-300
                    ${isMenuOpen 
                      ? 'bg-white/20 backdrop-blur-xl' 
                      : 'hover:bg-white/10'
                    }
                  `}
                >
                  <IconMenu className="w-6 h-6 text-white" />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      {isMobile && (
        <MobileNav 
          isOpen={isMenuOpen} 
          onClose={() => setIsMenuOpen(false)} 
        />
      )}

      {/* Tablet Navigation */}
      {isTablet && <TabletNav />}

      {/* Padding for content */}
      <div className={`
        ${isMobile ? 'pt-20' : ''}
        ${isTablet ? 'pl-20 pt-20' : ''}
        ${isDesktop ? 'pt-20' : ''}
      `} />
    </>
  );
};