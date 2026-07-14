// src/components/navigation/MobileNav.jsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IconX, IconPlus, IconCamera, IconFile, IconUpload, IconHeart } from '../icons';
import { navItems } from '../../config/navItems';
import { deviceColors } from '../../config/deviceColors';

export const MobileNav = ({ isOpen, onClose }) => {
  const location = useLocation();
  const [isFABOpen, setIsFABOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  // FAB Actions
  const fabActions = [
    { icon: <IconCamera />, label: 'Camera', path: '/camera' },
    { icon: <IconFile />, label: 'New Doc', path: '/new-doc' },
    { icon: <IconUpload />, label: 'Upload', path: '/upload' },
    { icon: <IconHeart />, label: 'Favorites', path: '/favorites' },
  ];

  return (
    <>
      {/* FULL-SCREEN OVERLAY */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Animated Gradient Background */}
          <div 
            className="absolute inset-0 animate-gradient-shift"
            style={{
              background: deviceColors.mobile.background,
              backgroundSize: '400% 400%',
            }}
          />
          
          {/* Floating Orbs */}
          <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-56 h-56 bg-yellow-400/20 rounded-full blur-3xl animate-float-delayed" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 z-50 p-3 rounded-full bg-white/10 backdrop-blur-xl hover:bg-white/20 transition-all duration-300 text-white shadow-xl"
          >
            <IconX className="w-6 h-6" />
          </button>

          {/* Navigation Items */}
          <div className="relative z-45 flex flex-col items-center justify-center h-full gap-4 px-8">
            {navItems.main.map((item, index) => {
              const isItemActive = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => {
                    onClose();
                    setActiveIndex(index);
                  }}
                  className={`
                    group relative px-8 py-4 rounded-2xl
                    transition-all duration-500 transform
                    ${isItemActive 
                      ? 'scale-110' 
                      : 'hover:scale-105'
                    }
                    animate-slide-in
                  `}
                  style={{ 
                    animationDelay: `${index * 80}ms`,
                  }}
                >
                  {/* Glow effect on active */}
                  {isItemActive && (
                    <span className="absolute inset-0 rounded-2xl bg-white/20 blur-xl animate-pulse" />
                  )}
                  
                  <span className={`
                    relative flex items-center gap-4 text-4xl font-bold
                    transition-all duration-300
                    ${isItemActive 
                      ? 'text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]' 
                      : 'text-white/70 group-hover:text-white'
                    }
                  `}>
                    <span className="text-5xl">{item.icon}</span>
                    {item.label}
                    
                    {/* Rainbow underline on active */}
                    {isItemActive && (
                      <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-red-400 via-yellow-400 via-green-400 via-blue-400 to-purple-400 rounded-full animate-rainbow" />
                    )}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* MOBILE FAB */}
      <div className="fixed bottom-8 right-8 z-30 md:hidden">
        {/* Backdrop */}
        {isFABOpen && (
          <div 
            className="fixed inset-0 z-20 bg-black/20 backdrop-blur-sm" 
            onClick={() => setIsFABOpen(false)}
          />
        )}

        {/* Speed Dial */}
        <div className="relative z-30">
          {isFABOpen && (
            <div className="absolute bottom-20 right-0 flex flex-col gap-3 items-end">
              {fabActions.map((action, index) => (
                <Link
                  key={index}
                  to={action.path}
                  onClick={() => {
                    setIsFABOpen(false);
                    onClose();
                  }}
                  className={`
                    flex items-center gap-3 px-5 py-3 rounded-full
                    bg-gradient-to-r ${deviceColors.mobile.fab.actions[index]}
                    text-white font-medium shadow-2xl
                    transition-all duration-300 transform
                    hover:scale-110 hover:shadow-[0_0_40px_rgba(120,80,255,0.4)]
                    animate-slide-up
                  `}
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <span className="text-sm">{action.label}</span>
                  <span className="text-xl">{action.icon}</span>
                </Link>
              ))}
            </div>
          )}

          {/* Main FAB */}
          <button
            onClick={() => {
              if (isOpen) onClose();
              setTimeout(() => setIsFABOpen(!isFABOpen), 200);
            }}
            className={`
              w-16 h-16 rounded-full shadow-2xl flex items-center justify-center
              transition-all duration-300 transform relative
              ${isFABOpen 
                ? 'bg-gradient-to-r from-red-500 to-rose-500 rotate-45 scale-110' 
                : `bg-gradient-to-r ${deviceColors.mobile.fab.primary} hover:scale-110`
              }
              shadow-purple-500/30 hover:shadow-purple-500/50
            `}
          >
            <IconPlus className="w-8 h-8 text-white transition-transform duration-300" />
            
            {/* Pulse ring */}
            {!isFABOpen && (
              <span className="absolute inset-0 rounded-full animate-ping bg-purple-400 opacity-20" />
            )}
          </button>
        </div>
      </div>
    </>
  );
};