// src/components/navigation/DesktopNav.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navItems } from '../../config/navItems';
import { deviceColors } from '../../config/deviceColors';

export const DesktopNav = () => {
  const location = useLocation();
  const [hoveredItem, setHoveredItem] = useState(null);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  // Color mapping for each nav item
  const itemColors = {
    'Home': { from: '#3b82f6', to: '#8b5cf6', glow: 'rgba(59,130,246,0.3)' },
    'Explore': { from: '#10b981', to: '#34d399', glow: 'rgba(16,185,129,0.3)' },
    'Create': { from: '#8b5cf6', to: '#ec4899', glow: 'rgba(139,92,246,0.3)' },
    'Community': { from: '#f59e0b', to: '#ef4444', glow: 'rgba(245,158,11,0.3)' },
    'Profile': { from: '#ec4899', to: '#f472b6', glow: 'rgba(236,72,153,0.3)' },
  };

  return (
    <nav className="hidden lg:flex items-center gap-1">
      {navItems.main.map((item) => {
        const isItemActive = isActive(item.path);
        const colors = itemColors[item.label] || itemColors.Home;
        
        return (
          <div
            key={item.path}
            className="relative"
            onMouseEnter={() => setHoveredItem(item.label)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <Link
              to={item.path}
              className={`
                relative px-5 py-3 rounded-xl font-medium
                transition-all duration-300 group
                ${isItemActive
                  ? 'text-white shadow-lg'
                  : 'text-gray-300 hover:text-white'
                }
              `}
            >
              {/* Background with hover effect */}
              <span className={`
                absolute inset-0 rounded-xl transition-all duration-300
                ${isItemActive
                  ? `bg-gradient-to-r from-[${colors.from}]/20 to-[${colors.to}]/20`
                  : 'bg-transparent group-hover:bg-white/5'
                }
              `} />

              {/* Content */}
              <span className="relative flex items-center gap-2">
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
                
                {/* Hotkey badge */}
                <span className="ml-2 px-1.5 py-0.5 text-[10px] font-mono bg-white/10 rounded text-white/50">
                  ⌘{item.hotkey || '?'}
                </span>
              </span>

              {/* Glow on hover */}
              {hoveredItem === item.label && !isItemActive && (
                <span 
                  className="absolute -inset-1 rounded-xl blur-xl opacity-30 animate-pulse"
                  style={{ background: `radial-gradient(circle, ${colors.glow}, transparent 70%)` }}
                />
              )}

              {/* Active indicator */}
              {isItemActive && (
                <>
                  <span 
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full shadow-[0_0_20px_rgba(99,102,241,0.5)]"
                    style={{ 
                      background: `linear-gradient(90deg, ${colors.from}, ${colors.to})`,
                    }}
                  />
                  <span 
                    className="absolute inset-0 rounded-xl blur-2xl opacity-20"
                    style={{ background: `radial-gradient(circle, ${colors.from}, transparent 70%)` }}
                  />
                </>
              )}
            </Link>

            {/* Dropdown indicator */}
            {item.hasDropdown && (
              <button className="ml-1 text-xs text-white/30 hover:text-white/60 transition-colors">
                ▼
              </button>
            )}
          </div>
        );
      })}

      {/* MEGA MENU */}
      {isMegaMenuOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 p-6 bg-gradient-to-br from-gray-900/98 to-gray-800/98 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-2xl">
          <div className="grid grid-cols-4 gap-6">
            {navItems.categories?.map((category) => (
              <div key={category.name} className="space-y-3">
                <h3 
                  className="text-sm font-bold uppercase tracking-wider"
                  style={{ color: category.color }}
                >
                  {category.name}
                </h3>
                {category.items.map((subItem) => (
                  <Link
                    key={subItem.path}
                    to={subItem.path}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 group"
                  >
                    <span className="text-lg group-hover:scale-110 transition-transform">
                      {subItem.icon}
                    </span>
                    <span>{subItem.label}</span>
                    {subItem.new && (
                      <span className="px-2 py-0.5 text-[10px] font-bold bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full">
                        NEW
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};