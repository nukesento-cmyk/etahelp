// src/pages/Admin/components/AdminStatusBadge.jsx
import React from 'react';

const AdminStatusBadge = ({ status, type = 'application' }) => {
  const getConfig = () => {
    if (type === 'application') {
      const configs = {
        pending: { label: 'Pending', color: 'bg-yellow-400/20 text-yellow-400' },
        processing: { label: 'Processing', color: 'bg-blue-400/20 text-blue-400' },
        submitted: { label: 'Submitted', color: 'bg-primary-400/20 text-primary-400' },
        approved: { label: 'Approved', color: 'bg-secondary-400/20 text-secondary-400' },
        rejected: { label: 'Rejected', color: 'bg-red-400/20 text-red-400' },
        needs_info: { label: 'Needs Info', color: 'bg-orange-400/20 text-orange-400' },
      };
      return configs[status] || configs.pending;
    } else {
      const configs = {
        pending: { label: 'Pending', color: 'bg-yellow-400/20 text-yellow-400' },
        active: { label: 'Active', color: 'bg-secondary-400/20 text-secondary-400' },
        suspended: { label: 'Suspended', color: 'bg-red-400/20 text-red-400' },
        cancelled: { label: 'Cancelled', color: 'bg-text-secondary/20 text-text-secondary' },
      };
      return configs[status] || configs.pending;
    }
  };

  const config = getConfig();

  return (
    <span className={`text-xs px-2 py-1 rounded-full ${config.color}`}>
      {config.label}
    </span>
  );
};

export default AdminStatusBadge;