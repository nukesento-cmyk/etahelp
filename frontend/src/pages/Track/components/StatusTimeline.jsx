// src/pages/Track/components/StatusTimeline.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  XCircle,
  FileText,
  Package,
  User,
  Plane,
  Home,
  CreditCard,
  Mail
} from 'lucide-react';

const StatusTimeline = ({ timeline, currentStatus }) => {
  const getStatusIcon = (step) => {
    const icons = {
      created: <FileText className="w-5 h-5" />,
      payment_confirmed: <CreditCard className="w-5 h-5" />,
      processing: <Package className="w-5 h-5" />,
      submitted: <Plane className="w-5 h-5" />,
      approved: <CheckCircle className="w-5 h-5" />,
      rejected: <XCircle className="w-5 h-5" />,
      needs_info: <AlertCircle className="w-5 h-5" />,
      email_sent: <Mail className="w-5 h-5" />,
      default: <Clock className="w-5 h-5" />,
    };
    return icons[step] || icons.default;
  };

  const getStatusColor = (step, isActive) => {
    if (isActive) {
      const colors = {
        created: 'text-primary-400',
        payment_confirmed: 'text-secondary-400',
        processing: 'text-blue-400',
        submitted: 'text-primary-400',
        approved: 'text-secondary-400',
        rejected: 'text-red-400',
        needs_info: 'text-orange-400',
        email_sent: 'text-secondary-400',
      };
      return colors[step] || 'text-primary-400';
    }
    return 'text-text-secondary';
  };

  const getStepLabel = (step) => {
    const labels = {
      created: 'Application Created',
      payment_confirmed: 'Payment Confirmed',
      processing: 'Application Processing',
      submitted: 'Submitted to Authorities',
      approved: 'eTA Approved',
      rejected: 'Application Rejected',
      needs_info: 'Additional Info Required',
      email_sent: 'eTA Sent to Email',
    };
    return labels[step] || step;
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

  // Get current status index
  const currentIndex = timeline.findIndex(t => t.status === currentStatus);

  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-glass-border">
        <div 
          className="w-full bg-gradient-to-b from-primary-400 to-secondary-400 transition-all duration-1000"
          style={{ 
            height: `${Math.max(0, (currentIndex + 1) / timeline.length * 100)}%` 
          }}
        />
      </div>

      {/* Timeline Items */}
      <div className="space-y-6">
        {timeline.map((item, index) => {
          const isActive = index <= currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-12"
            >
              {/* Dot */}
              <div className={`
                absolute left-0 w-10 h-10 rounded-full flex items-center justify-center
                ${isActive ? 'glass border border-glass-border' : 'bg-glass-background border border-glass-border'}
                ${isCurrent ? 'ring-2 ring-primary-400/50 shadow-glow-gold' : ''}
                transition-all duration-300
              `}>
                <div className={`
                  ${isActive ? getStatusColor(item.status, true) : 'text-text-secondary'}
                `}>
                  {getStatusIcon(item.status)}
                </div>
              </div>

              {/* Content */}
              <div className={`
                glass rounded-lg p-4 border transition-all duration-300
                ${isActive ? 'border-glass-border' : 'border-glass-border opacity-60'}
                ${isCurrent ? 'border-primary-400/30 shadow-glow-gold' : ''}
              `}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className={`
                      font-medium
                      ${isActive ? 'text-text-primary' : 'text-text-secondary'}
                    `}>
                      {getStepLabel(item.status)}
                    </h4>
                    {item.note && (
                      <p className="text-sm text-text-secondary mt-0.5">{item.note}</p>
                    )}
                  </div>
                  <div className="text-xs text-text-secondary shrink-0">
                    {formatDate(item.created_at)}
                  </div>
                </div>

                {isCurrent && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-2 pt-2 border-t border-glass-border"
                  >
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-400"></span>
                      </span>
                      <p className="text-xs text-primary-400">Current status</p>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default StatusTimeline;