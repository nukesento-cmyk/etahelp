// src/pages/Admin/AdminApplications.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import AdminTable from './components/AdminTable';
import AdminFilters from './components/AdminFilters';
import AdminModal from './components/AdminModal';
import AdminStatusBadge from './components/AdminStatusBadge';
import { useAdmin } from './hooks/useAdmin';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Search, Filter, Download, Eye, Edit, Trash2, Check, X } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminApplications = () => {
  const { applications, loading, fetchApplications, updateApplication, deleteApplication } = useAdmin();
  const [selectedApp, setSelectedApp] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    status: '',
    package: '',
    search: '',
    dateRange: '',
  });

  useEffect(() => {
    fetchApplications(filters);
  }, [filters]);

  const columns = [
    { key: 'order_reference', label: 'Order Ref', sortable: true },
    { key: 'applicant', label: 'Applicant', sortable: true },
    { key: 'email', label: 'Email' },
    { key: 'package', label: 'Package', sortable: true },
    { key: 'status', label: 'Status', render: (value) => <AdminStatusBadge status={value} /> },
    { key: 'created_at', label: 'Date', sortable: true },
    { key: 'actions', label: 'Actions', render: (_, row) => (
      <div className="flex items-center gap-2">
        <button 
          onClick={() => handleView(row)}
          className="p-1 rounded hover:bg-white/5 text-text-secondary hover:text-text-primary transition-colors"
        >
          <Eye className="w-4 h-4" />
        </button>
        <button 
          onClick={() => handleEdit(row)}
          className="p-1 rounded hover:bg-white/5 text-text-secondary hover:text-primary-400 transition-colors"
        >
          <Edit className="w-4 h-4" />
        </button>
        <button 
          onClick={() => handleDelete(row)}
          className="p-1 rounded hover:bg-white/5 text-text-secondary hover:text-red-400 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    ) },
  ];

  const handleView = (application) => {
    setSelectedApp(application);
    setIsModalOpen(true);
  };

  const handleEdit = (application) => {
    // Navigate to edit page or open modal
    toast.info('Edit functionality coming soon');
  };

  const handleDelete = async (application) => {
    if (window.confirm(`Are you sure you want to delete application ${application.order_reference}?`)) {
      try {
        await deleteApplication(application.id);
        toast.success('Application deleted successfully');
        fetchApplications(filters);
      } catch (error) {
        toast.error('Failed to delete application');
      }
    }
  };

  const handleStatusUpdate = async (applicationId, newStatus) => {
    try {
      await updateApplication(applicationId, { status: newStatus });
      toast.success(`Application status updated to ${newStatus}`);
      fetchApplications(filters);
      if (selectedApp) {
        setSelectedApp({ ...selectedApp, status: newStatus });
      }
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleExport = () => {
    toast.success('Export started. You will receive an email when ready.');
  };

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
  };

  const filterOptions = {
    status: [
      { value: '', label: 'All Status' },
      { value: 'pending', label: 'Pending' },
      { value: 'processing', label: 'Processing' },
      { value: 'submitted', label: 'Submitted' },
      { value: 'approved', label: 'Approved' },
      { value: 'rejected', label: 'Rejected' },
      { value: 'needs_info', label: 'Needs Info' },
    ],
    package: [
      { value: '', label: 'All Packages' },
      { value: 'guided', label: 'Guided' },
      { value: 'done_for_you', label: 'Done For You' },
      { value: 'expedited', label: 'Expedited' },
    ],
  };

  return (
    <>
      <MetaTags page="admin" noIndex={true} />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Applications</h1>
            <p className="text-text-secondary text-sm">Manage all eTA applications</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary" size="sm" onClick={handleExport} icon={<Download className="w-4 h-4" />}>
              Export
            </Button>
          </div>
        </div>

        {/* Filters */}
        <AdminFilters
          filters={filters}
          options={filterOptions}
          onFilterChange={handleFilterChange}
          onSearch={(search) => handleFilterChange({ search })}
        />

        {/* Table */}
        <div className="glass rounded-xl border border-glass-border overflow-hidden">
          <AdminTable
            columns={columns}
            data={applications}
            loading={loading}
            onRowClick={handleView}
          />
        </div>

        {/* Application Detail Modal */}
        {selectedApp && (
          <AdminModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title={`Application ${selectedApp.order_reference}`}
            size="lg"
          >
            <div className="space-y-6">
              {/* Status Update */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-text-secondary">Status:</span>
                  <AdminStatusBadge status={selectedApp.status} />
                </div>
                <div className="flex items-center gap-2">
                  <select
                    className="glass rounded-lg px-3 py-1.5 text-sm border border-glass-border"
                    onChange={(e) => handleStatusUpdate(selectedApp.id, e.target.value)}
                    defaultValue=""
                  >
                    <option value="">Update Status...</option>
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="submitted">Submitted</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                    <option value="needs_info">Needs Info</option>
                  </select>
                </div>
              </div>

              {/* Application Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass rounded-lg p-4 border border-glass-border">
                  <h4 className="text-sm font-semibold text-text-primary mb-2">Personal Information</h4>
                  <div className="space-y-1 text-sm">
                    <p><span className="text-text-secondary">Name:</span> {selectedApp.first_name} {selectedApp.last_name}</p>
                    <p><span className="text-text-secondary">Email:</span> {selectedApp.email}</p>
                    <p><span className="text-text-secondary">Phone:</span> {selectedApp.phone}</p>
                    <p><span className="text-text-secondary">Nationality:</span> {selectedApp.nationality}</p>
                  </div>
                </div>

                <div className="glass rounded-lg p-4 border border-glass-border">
                  <h4 className="text-sm font-semibold text-text-primary mb-2">Travel Details</h4>
                  <div className="space-y-1 text-sm">
                    <p><span className="text-text-secondary">Package:</span> {selectedApp.package}</p>
                    <p><span className="text-text-secondary">Arrival:</span> {selectedApp.arrival_date}</p>
                    <p><span className="text-text-secondary">Flight:</span> {selectedApp.flight_number}</p>
                    <p><span className="text-text-secondary">Purpose:</span> {selectedApp.purpose_of_visit}</p>
                  </div>
                </div>

                <div className="glass rounded-lg p-4 border border-glass-border">
                  <h4 className="text-sm font-semibold text-text-primary mb-2">Payment</h4>
                  <div className="space-y-1 text-sm">
                    <p><span className="text-text-secondary">Amount:</span> ${selectedApp.total_price}</p>
                    <p><span className="text-text-secondary">Status:</span> {selectedApp.is_paid ? '✅ Paid' : '❌ Not Paid'}</p>
                  </div>
                </div>

                <div className="glass rounded-lg p-4 border border-glass-border">
                  <h4 className="text-sm font-semibold text-text-primary mb-2">Documents</h4>
                  <div className="space-y-1 text-sm">
                    <p><span className="text-text-secondary">Passport Photo:</span> {selectedApp.passport_photo_url ? '✅' : '❌'}</p>
                    <p><span className="text-text-secondary">Passport Scan:</span> {selectedApp.passport_scan_url ? '✅' : '❌'}</p>
                    <p><span className="text-text-secondary">Hotel Booking:</span> {selectedApp.hotel_booking_url ? '✅' : '❌'}</p>
                  </div>
                </div>
              </div>

              {/* Admin Notes */}
              <div className="glass rounded-lg p-4 border border-glass-border">
                <h4 className="text-sm font-semibold text-text-primary mb-2">Admin Notes</h4>
                <textarea
                  className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-2 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                  rows="3"
                  placeholder="Add notes about this application..."
                  defaultValue={selectedApp.notes || ''}
                />
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-glass-border">
                <Button variant="success" size="sm" onClick={() => handleStatusUpdate(selectedApp.id, 'approved')}>
                  <Check className="w-4 h-4 mr-1" />
                  Approve
                </Button>
                <Button variant="danger" size="sm" onClick={() => handleStatusUpdate(selectedApp.id, 'rejected')}>
                  <X className="w-4 h-4 mr-1" />
                  Reject
                </Button>
                <Button variant="secondary" size="sm">
                  <Eye className="w-4 h-4 mr-1" />
                  View Documents
                </Button>
                <Button variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
                  Close
                </Button>
              </div>
            </div>
          </AdminModal>
        )}
      </div>
    </>
  );
};

export default AdminApplications;