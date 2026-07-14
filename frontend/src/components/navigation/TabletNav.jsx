// src/components/navigation/TabletNav.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navItems } from '../../config/navItems';
import { deviceColors } from '../../config/deviceColors';

export const TabletNav = () => {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* LEFT SIDEBAR */}
      <aside className={`
        fixed left-0 top-0 bottom-0 z-40
        transition-all duration-500 ease-in-out
        ${isCollapsed ? 'w-20' : 'w-72'}
        bg-gradient-to-b from-indigo-900/95 via-purple-900/95 to-pink-900/95
        backdrop-blur-2xl border-r border-white/10
        hidden md:flex lg:hidden
      `}>
        {/* Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-20 w-6 h-12 rounded-r-full bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg flex items-center justify-center text-white hover:scale-105 transition-transform"
        >
          <span className="text-xs">{isCollapsed ? '→' : '←'}</span>
        </button>

        {/* Logo */}
        <div className={`
          flex items-center gap-3 p-6 border-b border-white/10
          transition-all duration-300
          ${isCollapsed ? 'justify-center' : ''}
        `}>
          <span className="text-3xl">🚀</span>
          {!isCollapsed && (
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              AppName
            </span>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.main.map((item) => {
            const isItemActive = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  group relative flex items-center gap-4 px-4 py-3 rounded-2xl
                  transition-all duration-300
                  ${isItemActive 
                    ? 'bg-white/20 backdrop-blur-lg shadow-xl scale-105' 
                    : 'hover:bg-white/10 hover:scale-102'
                  }
                  ${isCollapsed ? 'justify-center' : ''}
                `}
              >
                {/* Active glow */}
                {isItemActive && (
                  <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl" />
                )}

                <span className={`
                  relative text-2xl transition-transform duration-300
                  ${isItemActive ? 'scale-110' : 'group-hover:scale-110'}
                `}>
                  {item.icon}
                </span>

                {!isCollapsed && (
                  <span className={`
                    relative font-medium transition-colors duration-300
                    ${isItemActive ? 'text-white' : 'text-white/70 group-hover:text-white'}
                  `}>
                    {item.label}
                  </span>
                )}

                {/* Active indicator */}
                {isItemActive && (
                  <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full shadow-[0_0_20px_rgba(99,102,241,0.5)]" />
                )}

                {/* Tooltip when collapsed */}
                {isCollapsed && (
                  <span className="absolute left-full ml-4 px-3 py-1 rounded-lg bg-gray-900 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap shadow-xl pointer-events-none">
                    {item.label}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom section with colors */}
        <div className={`
          p-6 border-t border-white/10
          ${isCollapsed ? 'flex justify-center' : ''}
        `}>
          <div className={`
            flex items-center gap-3 px-4 py-3 rounded-2xl
            bg-gradient-to-r from-purple-500/20 to-pink-500/20
            ${isCollapsed ? 'justify-center' : ''}
          `}>
            <span className="text-2xl">👤</span>
            {!isCollapsed && (
              <div>
                <p className="text-sm font-medium text-white">John Doe</p>
                <p className="text-xs text-white/50">Premium Plan</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* TABLET BOTTOM BAR (Alternative - use if you prefer bottom nav) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 md:hidden lg:hidden">
        <div className="flex items-center justify-around h-20 px-4 bg-gradient-to-r from-indigo-600/95 via-purple-600/95 to-pink-600/95 backdrop-blur-xl border-t border-white/10">
          {navItems.main.slice(0, 4).map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex flex-col items-center gap-1 px-4 py-2 rounded-xl
                transition-all duration-300 relative
                ${isActive(item.path)
                  ? 'text-white scale-110'
                  : 'text-white/60 hover:text-white hover:scale-105'
                }
              `}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
              
              {isActive(item.path) && (
                <>
                  <span className="absolute -top-2 w-8 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.5)]" />
                  <span className="absolute inset-0 rounded-xl bg-white/10 blur-sm" />
                </>
              )}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};