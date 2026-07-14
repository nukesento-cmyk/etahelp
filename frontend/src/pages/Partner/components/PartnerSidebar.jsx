// src/pages/Partner/components/PartnerSidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { branding } from '../../../config/theme';
import {
  IconDashboard,
  IconFileText,
  IconUsers,
  IconDollarSign,
  IconBarChart,
  IconSettings,
  IconLogOut,
  IconX,
  IconChevronRight
} from '../../../components/icons';

const PartnerSidebar = ({ isMobileOpen, setIsMobileOpen }) => {
  const location = useLocation();
  const { logout } = useAuth();

  const navItems = [
    { icon: <IconDashboard className="w-5 h-5" />, label: 'Dashboard', path: '/partner/dashboard' },
    { icon: <IconFileText className="w-5 h-5" />, label: 'Applications', path: '/partner/applications' },
    { icon: <IconUsers className="w-5 h-5" />, label: 'Clients', path: '/partner/clients' },
    { icon: <IconDollarSign className="w-5 h-5" />, label: 'Commission', path: '/partner/commission' },
    { icon: <IconBarChart className="w-5 h-5" />, label: 'Reports', path: '/partner/reports' },
    { icon: <IconSettings className="w-5 h-5" />, label: 'Settings', path: '/partner/settings' },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-50
          bg-background-secondary/95 backdrop-blur-xl
          border-r border-glass-border
          transition-all duration-300
          w-64
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-glass-border">
          <Link to="/partner/dashboard" className="flex items-center gap-2">
            <span className="text-2xl">{branding.logo.icon}</span>
            <span className="gradient-text text-lg font-bold">Partner Portal</span>
          </Link>
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden text-text-secondary hover:text-text-primary"
          >
            <IconX className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg
                  transition-all duration-200
                  ${active 
                    ? 'bg-primary-400/10 text-primary-400' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                  }
                `}
              >
                {item.icon}
                <span className="text-sm font-medium">{item.label}</span>
                {active && (
                  <div className="ml-auto w-1.5 h-8 rounded-full bg-primary-400" />
                )}
              </Link>
            );
          })}

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
              text-red-400 hover:text-red-300 hover:bg-red-500/10
              transition-all duration-200 mt-4"
          >
            <IconLogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </nav>

        {/* Plan Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-glass-border">
          <div className="glass rounded-lg p-3">
            <p className="text-xs text-text-secondary">Current Plan</p>
            <p className="text-sm font-semibold text-text-primary">Pro Plan</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-secondary-400">● Active</span>
              <span className="text-xs text-text-secondary">• 150/200 apps</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default PartnerSidebar;