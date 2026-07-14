// src/pages/Track/components/StatusUpdateCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Bell, CheckCircle, AlertCircle, Clock } from 'lucide-react';

const StatusUpdateCard = ({ update }) => {
  const getIcon = (type) => {
    const icons = {
      status_change: <Bell className="w-5 h-5 text-primary-400" />,
      approval: <CheckCircle className="w-5 h-5 text-secondary-400" />,
      error: <AlertCircle className="w-5 h-5 text-red-400" />,
      info: <Clock className="w-5 h-5 text-blue-400" />,
    };
    return icons[type] || icons.info;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-start gap-3 p-3 rounded-lg hover:bg-glass-background transition-colors"
    >
      <div className="shrink-0 mt-0.5">
        {getIcon(update.type)}
      </div>
      <div className="flex-1">
        <p className="text-sm text-text-primary">{update.message}</p>
        <p className="text-xs text-text-secondary">{formatDate(update.created_at)}</p>
      </div>
    </motion.div>
  );
};

export default StatusUpdateCard;