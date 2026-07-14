// src/pages/Partner/components/PartnerApplicationCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  User, 
  FileText, 
  ArrowRight,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const PartnerApplicationCard = ({ application }) => {
  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-400/20 text-yellow-400',
      processing: 'bg-blue-400/20 text-blue-400',
      submitted: 'bg-primary-400/20 text-primary-400',
      approved: 'bg-secondary-400/20 text-secondary-400',
      rejected: 'bg-red-400/20 text-red-400',
      needs_info: 'bg-orange-400/20 text-orange-400',
    };
    return colors[status] || colors.pending;
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: <Clock className="w-4 h-4" />,
      processing: <Clock className="w-4 h-4 animate-spin" />,
      submitted: <FileText className="w-4 h-4" />,
      approved: <CheckCircle className="w-4 h-4" />,
      rejected: <AlertCircle className="w-4 h-4" />,
      needs_info: <AlertCircle className="w-4 h-4" />,
    };
    return icons[status] || icons.pending;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="glass rounded-lg p-4 border border-glass-border hover:border-glass-border/50 transition-all duration-300"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary-400/10 flex items-center justify-center text-primary-400">
              <User className="w-4 h-4" />
            </div>
            <div>
              <p className="font-medium text-text-primary">
                {application.first_name} {application.last_name}
              </p>
              <p className="text-xs text-text-secondary">
                {application.email} • {application.phone}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-2 text-sm">
            <span className="text-text-secondary flex items-center gap-1">
              <FileText className="w-3 h-3" />
              {application.order_reference}
            </span>
            <span className="text-text-secondary flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDate(application.created_at)}
            </span>
            <span className="text-text-secondary">
              Package: <span className="text-text-primary">{application.package}</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className={`text-xs px-2.5 py-1 rounded-full flex items-center gap-1 ${getStatusColor(application.status)}`}>
            {getStatusIcon(application.status)}
            {application.status}
          </span>
          <Link
            to={`/partner/applications/${application.id}`}
            className="p-2 rounded-lg glass hover:bg-white/5 transition-colors"
          >
            <ArrowRight className="w-4 h-4 text-text-secondary" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default PartnerApplicationCard;