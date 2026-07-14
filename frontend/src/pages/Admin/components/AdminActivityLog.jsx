// src/pages/Admin/components/AdminActivityLog.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IconUser,
  IconFileText,
  IconUsers,
  IconDollarSign,
  IconCheckCircle,
  IconXCircle,
  IconClock,
  IconAlertCircle,
  IconRefresh,
  IconSearch,
  IconFilter,
  IconChevronDown,
  IconChevronUp,
  IconExternalLink,
  IconLoader
} from '../../../components/icons';
import { formatDistanceToNow, format } from 'date-fns';

const AdminActivityLog = ({ activities, loading = false, onRefresh }) => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedItems, setExpandedItems] = useState({});
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'grid'

  const activityTypes = [
    { value: 'all', label: 'All Activities', icon: <IconClock className="w-4 h-4" /> },
    { value: 'user', label: 'Users', icon: <IconUser className="w-4 h-4" /> },
    { value: 'application', label: 'Applications', icon: <IconFileText className="w-4 h-4" /> },
    { value: 'partner', label: 'Partners', icon: <IconUsers className="w-4 h-4" /> },
    { value: 'payment', label: 'Payments', icon: <IconDollarSign className="w-4 h-4" /> },
    { value: 'system', label: 'System', icon: <IconAlertCircle className="w-4 h-4" /> },
  ];

  const getActivityIcon = (type, status) => {
    const icons = {
      user: <IconUser className="w-4 h-4" />,
      application: <IconFileText className="w-4 h-4" />,
      partner: <IconUsers className="w-4 h-4" />,
      payment: <IconDollarSign className="w-4 h-4" />,
      system: <IconAlertCircle className="w-4 h-4" />,
    };

    const statusIcons = {
      success: <IconCheckCircle className="w-4 h-4 text-secondary-400" />,
      error: <IconXCircle className="w-4 h-4 text-red-400" />,
      pending: <IconClock className="w-4 h-4 text-yellow-400" />,
    };

    return status ? statusIcons[status] || icons[type] : icons[type] || icons.system;
  };

  const getActivityColor = (type) => {
    const colors = {
      user: 'text-blue-400 bg-blue-400/10',
      application: 'text-primary-400 bg-primary-400/10',
      partner: 'text-secondary-400 bg-secondary-400/10',
      payment: 'text-green-400 bg-green-400/10',
      system: 'text-purple-400 bg-purple-400/10',
    };
    return colors[type] || 'text-text-secondary bg-glass-background';
  };

  const getStatusColor = (status) => {
    const colors = {
      success: 'text-secondary-400 bg-secondary-400/10 border-secondary-400/20',
      error: 'text-red-400 bg-red-400/10 border-red-400/20',
      pending: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
    };
    return colors[status] || 'text-text-secondary bg-glass-background border-glass-border';
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return 'Just now';
    try {
      const date = new Date(timestamp);
      return formatDistanceToNow(date, { addSuffix: true });
    } catch {
      return 'Just now';
    }
  };

  const formatFullTime = (timestamp) => {
    if (!timestamp) return 'Unknown time';
    try {
      const date = new Date(timestamp);
      return format(date, 'MMM d, yyyy HH:mm:ss');
    } catch {
      return 'Unknown time';
    }
  };

  const toggleExpand = (id) => {
    setExpandedItems(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Filter and search activities
  useEffect(() => {
    let filtered = activities || [];

    // Filter by type
    if (filter !== 'all') {
      filtered = filtered.filter(activity => activity.type === filter);
    }

    // Search by user, action, or details
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(activity =>
        activity.user?.toLowerCase().includes(term) ||
        activity.action?.toLowerCase().includes(term) ||
        activity.details?.toLowerCase().includes(term) ||
        activity.type?.toLowerCase().includes(term)
      );
    }

    setFilteredActivities(filtered);
  }, [activities, filter, searchTerm]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <IconLoader className="w-8 h-8 animate-spin text-primary-400 mx-auto" />
          <p className="text-text-secondary text-sm mt-2">Loading activities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-text-secondary">
            {filteredActivities.length} {filteredActivities.length === 1 ? 'activity' : 'activities'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search activities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="glass rounded-lg px-3 py-1.5 pl-8 text-sm text-text-primary placeholder-text-secondary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none w-40 sm:w-56"
            />
            <IconSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          </div>

          {/* Filter */}
          <div className="flex gap-1">
            {activityTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => setFilter(type.value)}
                className={`
                  flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition-all
                  ${filter === type.value
                    ? 'glass border-primary-400/50 text-primary-400'
                    : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                  }
                `}
              >
                {type.icon}
                <span className="hidden sm:inline">{type.label}</span>
              </button>
            ))}
          </div>

          {/* Refresh */}
          {onRefresh && (
            <button
              onClick={onRefresh}
              className="p-1.5 rounded-lg glass hover:bg-white/5 transition-colors"
              aria-label="Refresh activities"
            >
              <IconRefresh className="w-4 h-4 text-text-secondary" />
            </button>
          )}
        </div>
      </div>

      {/* Activities List */}
      {filteredActivities.length > 0 ? (
        <div className="space-y-2">
          <AnimatePresence initial={false}>
            {filteredActivities.map((activity, index) => {
              const isExpanded = expandedItems[activity.id || index];
              
              return (
                <motion.div
                  key={activity.id || index}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="glass rounded-lg border border-glass-border hover:border-glass-border/50 transition-all duration-300"
                >
                  <div className="p-3">
                    <div className="flex items-start gap-3">
                      {/* Icon */}
                      <div className={`
                        p-2 rounded-lg shrink-0
                        ${getActivityColor(activity.type)}
                      `}>
                        {getActivityIcon(activity.type, activity.status)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-medium text-text-primary">
                              {activity.user || 'System'}
                            </p>
                            <p className="text-sm text-text-secondary">
                              {activity.action}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs text-text-secondary">
                              {formatTime(activity.time || activity.timestamp || activity.created_at)}
                            </span>
                            {activity.status && (
                              <span className={`
                                text-xs px-2 py-0.5 rounded-full border
                                ${getStatusColor(activity.status)}
                              `}>
                                {activity.status}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Details */}
                        {activity.details && (
                          <div className="mt-1">
                            <button
                              onClick={() => toggleExpand(activity.id || index)}
                              className="flex items-center gap-1 text-xs text-text-secondary hover:text-text-primary transition-colors"
                            >
                              {isExpanded ? (
                                <>
                                  <IconChevronUp className="w-3 h-3" />
                                  Show less
                                </>
                              ) : (
                                <>
                                  <IconChevronDown className="w-3 h-3" />
                                  Show details
                                </>
                              )}
                            </button>

                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden"
                                >
                                  <div className="mt-2 p-3 rounded-lg bg-glass-background border border-glass-border">
                                    <p className="text-sm text-text-secondary whitespace-pre-wrap">
                                      {activity.details}
                                    </p>
                                    {activity.metadata && (
                                      <div className="mt-2 pt-2 border-t border-glass-border">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                                          {Object.entries(activity.metadata).map(([key, value]) => (
                                            <div key={key} className="text-xs">
                                              <span className="text-text-secondary">{key}:</span>
                                              <span className="text-text-primary ml-1">
                                                {typeof value === 'object' 
                                                  ? JSON.stringify(value) 
                                                  : value || 'N/A'
                                                }
                                              </span>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    )}
                                    {activity.time && (
                                      <div className="mt-2 pt-2 border-t border-glass-border">
                                        <p className="text-xs text-text-secondary">
                                          {formatFullTime(activity.time || activity.timestamp || activity.created_at)}
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-8">
          <div className="text-4xl mb-3">📋</div>
          <p className="text-text-secondary">No activities found</p>
          {(filter !== 'all' || searchTerm) && (
            <button
              onClick={() => {
                setFilter('all');
                setSearchTerm('');
              }}
              className="text-primary-400 hover:text-primary-300 transition-colors text-sm mt-2"
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* Footer */}
      {filteredActivities.length > 0 && (
        <div className="flex items-center justify-between text-xs text-text-secondary pt-2 border-t border-glass-border">
          <span>
            Showing {filteredActivities.length} of {activities?.length || 0} activities
          </span>
          <div className="flex items-center gap-2">
            <button className="hover:text-text-primary transition-colors">
              View all
            </button>
            <span>•</span>
            <button 
              onClick={onRefresh}
              className="hover:text-text-primary transition-colors flex items-center gap-1"
            >
              <IconRefresh className="w-3 h-3" />
              Refresh
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminActivityLog;