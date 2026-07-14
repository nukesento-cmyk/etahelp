// src/components/layout/Header.jsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  IconMenu, 
  IconX, 
  IconPlus,
  IconCamera,
  IconFile,
  IconUpload,
  IconSearch,
  IconHeart,
  IconUser
} from '../icons';
import { navItems } from '../../config/navItems';
import { branding } from '../../config/theme';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFABOpen, setIsFABOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Close FAB when menu opens (Smart Dismissal)
  useEffect(() => {
    if (isMenuOpen && isFABOpen) {
      setIsFABOpen(false);
    }
  }, [isMenuOpen, isFABOpen]);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  // FAB Actions Configuration
  const fabActions = [
    { 
      icon: <IconCamera />, 
      label: 'Camera', 
      path: '/camera',
      color: 'bg-blue-500'
    },
    { 
      icon: <IconFile />, 
      label: 'New Doc', 
      path: '/new-doc',
      color: 'bg-green-500'
    },
    { 
      icon: <IconUpload />, 
      label: 'Upload', 
      path: '/upload',
      color: 'bg-purple-500'
    },
    { 
      icon: <IconSearch />, 
      label: 'Search', 
      path: '/search',
      color: 'bg-orange-500'
    },
  ];

  return (
    <>
      {/* HEADER */}
      <header
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-250
          ${isScrolled ? 'glass shadow-lg opacity-95' : 'bg-transparent'}
        `}
      >
        <nav className="container-custom py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
              <span className="text-3xl">{branding.logo.icon}</span>
              <span className="gradient-text">{branding.logo.text}</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.main.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    text-sm font-medium transition-colors relative
                    ${isActive(item.path)
                      ? 'text-primary-400'
                      : 'text-text-secondary hover:text-text-primary'
                    }
                    ${item.isPrimary ? 'btn-primary text-sm px-4 py-2' : ''}
                  `}
                >
                  {item.label}
                  {isActive(item.path) && !item.isPrimary && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary-400 rounded-full" />
                  )}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-text-primary p-2 relative z-60 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <IconX className="w-6 h-6" />
              ) : (
                <IconMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* FULL-SCREEN OVERLAY MENU */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 z-40 md:hidden"
          style={{ 
            top: 0, 
            left: 0, 
            right: 0, 
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.94)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
          }}
        >
          {/* Close button - top right */}
          <button
            onClick={() => setIsMenuOpen(false)}
            className="absolute top-5 right-5 text-white/70 hover:text-white p-3 hover:bg-white/10 rounded-full transition-all duration-200 z-50"
            aria-label="Close menu"
          >
            <IconX className="w-7 h-7" />
          </button>

          {/* Close on backdrop click (optional - click outside content) */}
          <div 
            className="absolute inset-0 z-40"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Navigation Items - Centered vertically with staggered animation */}
          <div className="relative z-45 flex flex-col items-center justify-center h-full gap-5 px-8">
            {navItems.main.map((item, index) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`
                  text-3xl md:text-4xl font-medium transition-all duration-300
                  hover:scale-105 transform
                  ${isActive(item.path)
                    ? 'text-primary-400'
                    : 'text-white/70 hover:text-white'
                  }
                  ${item.isPrimary ? 'btn-primary text-lg px-8 py-3 mt-4' : ''}
                  animate-fade-in-up
                `}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                {item.label}
              </Link>
            ))}
            
            {/* Footer hint */}
            <p className="absolute bottom-10 text-white/20 text-sm font-light tracking-wider animate-pulse">
              Tap ✕ or swipe down to close
            </p>
          </div>
        </div>
      )}

      {/* FLOATING ACTION BUTTON (FAB) - Only visible on mobile */}
      <div className="fixed bottom-8 right-8 z-30 md:hidden">
        {/* Backdrop - closes FAB when clicking outside */}
        {isFABOpen && (
          <div 
            className="fixed inset-0 z-20" 
            onClick={() => setIsFABOpen(false)}
          />
        )}

        {/* Speed Dial Options */}
        <div className="relative z-30">
          {isFABOpen && (
            <div className="absolute bottom-20 right-0 flex flex-col gap-3 items-end">
              {fabActions.map((action, index) => (
                <Link
                  key={index}
                  to={action.path}
                  onClick={() => {
                    setIsFABOpen(false);
                    // Optional: Add analytics tracking here
                  }}
                  className={`
                    flex items-center gap-3 
                    bg-white/10 backdrop-blur-md hover:bg-white/20 
                    border border-white/10
                    text-white px-4 py-2 rounded-full 
                    transition-all duration-200
                    hover:scale-105 hover:shadow-xl transform
                    animate-slide-up
                  `}
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <span className="text-sm font-medium">{action.label}</span>
                  <span className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    ${action.color || 'bg-primary-500'}
                    shadow-lg
                  `}>
                    {action.icon}
                  </span>
                </Link>
              ))}
            </div>
          )}

          {/* Main FAB Button */}
          <button
            onClick={() => {
              // If menu is open, close it first, then toggle FAB
              if (isMenuOpen) {
                setIsMenuOpen(false);
                setTimeout(() => setIsFABOpen(!isFABOpen), 300);
              } else {
                setIsFABOpen(!isFABOpen);
              }
            }}
            className={`
              w-14 h-14 rounded-full shadow-2xl flex items-center justify-center
              transition-all duration-300 transform relative
              ${isFABOpen 
                ? 'bg-red-500 hover:bg-red-600 rotate-45' 
                : 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 hover:scale-105'
              }
              shadow-primary-500/30 hover:shadow-primary-500/50
            `}
          >
            <IconPlus className={`w-7 h-7 text-white transition-transform duration-300 ${isFABOpen ? 'rotate-45' : ''}`} />
            
            {/* Pulse ring animation when closed */}
            {!isFABOpen && (
              <span className="absolute inset-0 rounded-full animate-ping bg-primary-400 opacity-20" />
            )}
          </button>
        </div>
      </div>
    </>
  );
};