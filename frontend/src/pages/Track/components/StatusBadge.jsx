// src/pages/Track/components/StatusBadge.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, AlertCircle, XCircle, FileText, RefreshCw } from 'lucide-react';

const StatusBadge = ({ status }) => {
  const statusConfig = {
    pending: {
      label: 'Pending',
      color: 'bg-yellow-400/20 text-yellow-400 border-yellow-400/20',
      icon: <Clock className="w-4 h-4" />,
    },
    processing: {
      label: 'Processing',
      color: 'bg-blue-400/20 text-blue-400 border-blue-400/20',
      icon: <RefreshCw className="w-4 h-4 animate-spin" />,
    },
    submitted: {
      label: 'Submitted',
      color: 'bg-primary-400/20 text-primary-400 border-primary-400/20',
      icon: <FileText className="w-4 h-4" />,
    },
    approved: {
      label: 'Approved',
      color: 'bg-secondary-400/20 text-secondary-400 border-secondary-400/20',
      icon: <CheckCircle className="w-4 h-4" />,
    },
    rejected: {
      label: 'Rejected',
      color: 'bg-red-400/20 text-red-400 border-red-400/20',
      icon: <XCircle className="w-4 h-4" />,
    },
    needs_info: {
      label: 'Needs Info',
      color: 'bg-orange-400/20 text-orange-400 border-orange-400/20',
      icon: <AlertCircle className="w-4 h-4" />,
    },
  };

  const config = statusConfig[status] || statusConfig.pending;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`
        flex items-center gap-2 px-3 py-1.5 rounded-full border
        ${config.color}
        ${status === 'processing' ? 'animate-pulse-slow' : ''}
      `}
    >
      {config.icon}
      <span className="text-sm font-medium">{config.label}</span>
      {status === 'processing' && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400"></span>
        </span>
      )}
    </motion.div>
  );
};

export default StatusBadge;