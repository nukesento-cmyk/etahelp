// src/pages/Partner/components/PartnerHeader.jsx
import React, { useState } from 'react';
import { IconMenu, IconBell, IconUser, IconSearch, IconChevronDown } from '../../../components/icons';

const PartnerHeader = ({ title, onMenuToggle }) => {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const notifications = [
    { id: 1, message: 'Application ETA-ABC123 approved', time: '5 min ago', read: false },
    { id: 2, message: 'New client added', time: '1 hour ago', read: false },
    { id: 3, message: 'Commission credited: $45.00', time: '3 hours ago', read: true },
  ];

  return (
    <header className="glass border-b border-glass-border sticky top-0 z-30">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuToggle}
            className="lg:hidden text-text-secondary hover:text-text-primary transition-colors"
          >
            <IconMenu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold text-text-primary">{title}</h1>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="hidden md:flex items-center relative">
            <input
              type="text"
              placeholder="Search..."
              className="glass rounded-lg px-4 py-1.5 pl-9 text-sm text-text-primary placeholder-text-secondary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
            />
            <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="glass p-2 rounded-lg hover:bg-white/5 transition-colors relative"
            >
              <IconBell className="w-5 h-5 text-text-secondary" />
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">
                  {notifications.filter(n => !n.read).length}
                </span>
              )}
            </button>

            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 glass rounded-lg border border-glass-border shadow-xl overflow-hidden">
                <div className="p-3 border-b border-glass-border">
                  <p className="text-sm font-semibold text-text-primary">Notifications</p>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`px-3 py-2 hover:bg-white/5 transition-colors cursor-pointer ${
                        !notif.read ? 'bg-primary-400/5' : ''
                      }`}
                    >
                      <p className="text-sm text-text-primary">{notif.message}</p>
                      <p className="text-xs text-text-secondary">{notif.time}</p>
                    </div>
                  ))}
                </div>
                <div className="p-2 border-t border-glass-border text-center">
                  <button className="text-xs text-primary-400 hover:text-primary-300 transition-colors">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 glass px-3 py-1.5 rounded-lg hover:bg-white/5 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-primary-400/20 flex items-center justify-center text-primary-400 font-semibold">
                JD
              </div>
              <span className="hidden md:block text-sm text-text-primary">John Doe</span>
              <IconChevronDown className="w-4 h-4 text-text-secondary" />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 glass rounded-lg border border-glass-border shadow-xl overflow-hidden">
                <div className="p-3 border-b border-glass-border">
                  <p className="text-sm font-semibold text-text-primary">John Doe</p>
                  <p className="text-xs text-text-secondary">john@company.com</p>
                </div>
                <div className="py-1">
                  <button className="w-full px-3 py-2 text-sm text-text-secondary hover:bg-white/5 hover:text-text-primary transition-colors text-left">
                    Profile Settings
                  </button>
                  <button className="w-full px-3 py-2 text-sm text-text-secondary hover:bg-white/5 hover:text-text-primary transition-colors text-left">
                    Account Settings
                  </button>
                  <hr className="border-glass-border my-1" />
                  <button className="w-full px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors text-left">
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default PartnerHeader;