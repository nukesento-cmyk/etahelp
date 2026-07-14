// src/pages/Track/TrackStatus.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  XCircle,
  FileText,
  Mail,
  Download,
  RefreshCw
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import StatusTimeline from './components/StatusTimeline';
import StatusBadge from './components/StatusBadge';
import ApplicationDetails from './components/ApplicationDetails';

const TrackStatus = ({ application, status, timeline, loading, onReset }) => {
  const getStatusColor = (status) => {
    const colors = {
      pending: 'text-yellow-400',
      processing: 'text-blue-400',
      submitted: 'text-primary-400',
      approved: 'text-secondary-400',
      rejected: 'text-red-400',
      needs_info: 'text-orange-400',
    };
    return colors[status] || 'text-text-secondary';
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: <Clock className="w-6 h-6" />,
      processing: <RefreshCw className="w-6 h-6 animate-spin" />,
      submitted: <FileText className="w-6 h-6" />,
      approved: <CheckCircle className="w-6 h-6" />,
      rejected: <XCircle className="w-6 h-6" />,
      needs_info: <AlertCircle className="w-6 h-6" />,
    };
    return icons[status] || <Clock className="w-6 h-6" />;
  };

  const getStatusMessage = (status) => {
    const messages = {
      pending: 'Awaiting payment or processing. Your application will be reviewed once payment is confirmed.',
      processing: 'We\'re working on your application. This usually takes 24-72 hours.',
      submitted: 'Your application has been submitted to the Kenya immigration authorities.',
      approved: 'Congratulations! Your Kenya eTA has been approved. Check your email for the document.',
      rejected: 'Your application has been rejected. Please contact support for more information.',
      needs_info: 'We need additional information. Please check your email for details.',
    };
    return messages[status] || 'Your application is being processed.';
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header with Status */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className={`
            w-14 h-14 rounded-full flex items-center justify-center
            ${status?.status ? `${getStatusColor(status.status)} bg-opacity-20` : 'bg-text-secondary/10'}
          `}>
            {status?.status ? getStatusIcon(status.status) : <Clock className="w-6 h-6" />}
          </div>
          <div>
            <h2 className="text-xl font-bold text-text-primary">
              {application?.first_name} {application?.last_name}
            </h2>
            <p className="text-sm text-text-secondary">
              {application?.order_reference}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <StatusBadge status={status?.status} />
          <Button
            variant="secondary"
            size="sm"
            onClick={onReset}
            className="text-sm"
          >
            <RefreshCw className="w-4 h-4 mr-1" />
            New Search
          </Button>
        </div>
      </div>

      {/* Status Message */}
      <div className="glass rounded-lg p-4 border border-glass-border">
        <div className="flex items-start gap-3">
          <div className={`${getStatusColor(status?.status)} shrink-0 mt-0.5`}>
            {status?.status && getStatusIcon(status.status)}
          </div>
          <div>
            <p className="text-sm text-text-primary font-medium">
              {status?.status ? status.status.toUpperCase().replace(/_/g, ' ') : 'Loading...'}
            </p>
            <p className="text-sm text-text-secondary">
              {status?.status ? getStatusMessage(status.status) : 'Loading status...'}
            </p>
            {status?.estimated_completion && (
              <p className="text-xs text-text-secondary mt-1">
                Estimated completion: {status.estimated_completion}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Status Timeline */}
      <div className="glass rounded-lg p-4 border border-glass-border">
        <h3 className="text-sm font-medium text-text-primary mb-4">Application Timeline</h3>
        <StatusTimeline timeline={timeline} currentStatus={status?.status} />
      </div>

      {/* Application Details */}
      <div className="glass rounded-lg p-4 border border-glass-border">
        <h3 className="text-sm font-medium text-text-primary mb-4">Application Details</h3>
        <ApplicationDetails application={application} />
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        {status?.status === 'approved' && (
          <Button
            variant="success"
            icon={<Download className="w-5 h-5" />}
          >
            Download eTA
          </Button>
        )}
        {status?.status === 'needs_info' && (
          <Button
            variant="primary"
            icon={<Mail className="w-5 h-5" />}
          >
            Respond to Request
          </Button>
        )}
        <Button
          variant="secondary"
          icon={<Mail className="w-5 h-5" />}
          onClick={() => window.location.href = '/contact'}
        >
          Contact Support
        </Button>
        {status?.status === 'rejected' && (
          <Button
            variant="primary"
            icon={<RefreshCw className="w-5 h-5" />}
            onClick={() => window.location.href = '/apply'}
          >
            Reapply
          </Button>
        )}
      </div>
    </motion.div>
  );
};

export default TrackStatus;