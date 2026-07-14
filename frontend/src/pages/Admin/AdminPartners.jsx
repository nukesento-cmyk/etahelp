// src/pages/Admin/AdminPartners.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import AdminTable from './components/AdminTable';
import AdminFilters from './components/AdminFilters';
import AdminModal from './components/AdminModal';
import AdminStatusBadge from './components/AdminStatusBadge';
import { useAdmin } from './hooks/useAdmin';
import { Button } from '../../components/common/Button';
import { Eye, Edit, Trash2, Check, X, Building, Mail, Phone } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminPartners = () => {
  const { partners, loading, fetchPartners, updatePartner, deletePartner } = useAdmin();
  const [selectedPartner, setSelectedPartner] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    status: '',
    plan: '',
    search: '',
  });

  useEffect(() => {
    fetchPartners(filters);
  }, [filters]);

  const columns = [
    { key: 'partner_reference', label: 'Reference', sortable: true },
    { key: 'company_name', label: 'Company', sortable: true },
    { key: 'company_email', label: 'Email' },
    { key: 'selected_plan', label: 'Plan', sortable: true },
    { key: 'status', label: 'Status', render: (value) => <AdminStatusBadge status={value} type="partner" /> },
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

  const handleView = (partner) => {
    setSelectedPartner(partner);
    setIsModalOpen(true);
  };

  const handleEdit = (partner) => {
    toast.info('Edit functionality coming soon');
  };

  const handleDelete = async (partner) => {
    if (window.confirm(`Are you sure you want to delete partner ${partner.company_name}?`)) {
      try {
        await deletePartner(partner.id);
        toast.success('Partner deleted successfully');
        fetchPartners(filters);
      } catch (error) {
        toast.error('Failed to delete partner');
      }
    }
  };

  const handleStatusUpdate = async (partnerId, newStatus) => {
    try {
      await updatePartner(partnerId, { status: newStatus });
      toast.success(`Partner status updated to ${newStatus}`);
      fetchPartners(filters);
      if (selectedPartner) {
        setSelectedPartner({ ...selectedPartner, status: newStatus });
      }
    } catch (error) {
      toast.error('Failed to update partner status');
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
  };

  const filterOptions = {
    status: [
      { value: '', label: 'All Status' },
      { value: 'pending', label: 'Pending' },
      { value: 'active', label: 'Active' },
      { value: 'suspended', label: 'Suspended' },
      { value: 'cancelled', label: 'Cancelled' },
    ],
    plan: [
      { value: '', label: 'All Plans' },
      { value: 'basic', label: 'Basic' },
      { value: 'pro', label: 'Pro' },
      { value: 'enterprise', label: 'Enterprise' },
    ],
  };

  return (
    <>
      <MetaTags page="admin" noIndex={true} />

      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Partners</h1>
            <p className="text-text-secondary text-sm">Manage partner applications and subscriptions</p>
          </div>
        </div>

        <AdminFilters
          filters={filters}
          options={filterOptions}
          onFilterChange={handleFilterChange}
          onSearch={(search) => handleFilterChange({ search })}
        />

        <div className="glass rounded-xl border border-glass-border overflow-hidden">
          <AdminTable
            columns={columns}
            data={partners}
            loading={loading}
            onRowClick={handleView}
          />
        </div>

        {selectedPartner && (
          <AdminModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title={`Partner: ${selectedPartner.company_name}`}
            size="lg"
          >
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-text-secondary">Status:</span>
                  <AdminStatusBadge status={selectedPartner.status} type="partner" />
                </div>
                <div className="flex items-center gap-2">
                  <select
                    className="glass rounded-lg px-3 py-1.5 text-sm border border-glass-border"
                    onChange={(e) => handleStatusUpdate(selectedPartner.id, e.target.value)}
                    defaultValue=""
                  >
                    <option value="">Update Status...</option>
                    <option value="pending">Pending</option>
                    <option value="active">Active</option>
                    <option value="suspended">Suspended</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass rounded-lg p-4 border border-glass-border">
                  <h4 className="text-sm font-semibold text-text-primary mb-2 flex items-center gap-2">
                    <Building className="w-4 h-4" />
                    Company Details
                  </h4>
                  <div className="space-y-1 text-sm">
                    <p><span className="text-text-secondary">Name:</span> {selectedPartner.company_name}</p>
                    <p><span className="text-text-secondary">Registration:</span> {selectedPartner.company_registration}</p>
                    <p><span className="text-text-secondary">Email:</span> {selectedPartner.company_email}</p>
                    <p><span className="text-text-secondary">Phone:</span> {selectedPartner.company_phone}</p>
                    <p><span className="text-text-secondary">Address:</span> {selectedPartner.company_address}</p>
                  </div>
                </div>

                <div className="glass rounded-lg p-4 border border-glass-border">
                  <h4 className="text-sm font-semibold text-text-primary mb-2 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Contact Person
                  </h4>
                  <div className="space-y-1 text-sm">
                    <p><span className="text-text-secondary">Name:</span> {selectedPartner.contact_name}</p>
                    <p><span className="text-text-secondary">Title:</span> {selectedPartner.contact_title}</p>
                    <p><span className="text-text-secondary">Email:</span> {selectedPartner.contact_email}</p>
                    <p><span className="text-text-secondary">Phone:</span> {selectedPartner.contact_phone}</p>
                  </div>
                </div>

                <div className="glass rounded-lg p-4 border border-glass-border">
                  <h4 className="text-sm font-semibold text-text-primary mb-2">Plan & Payment</h4>
                  <div className="space-y-1 text-sm">
                    <p><span className="text-text-secondary">Plan:</span> {selectedPartner.selected_plan}</p>
                    <p><span className="text-text-secondary">Monthly Fee:</span> ${selectedPartner.monthly_fee}</p>
                    <p><span className="text-text-secondary">Payment Status:</span> {selectedPartner.is_paid ? '✅ Paid' : '❌ Not Paid'}</p>
                  </div>
                </div>

                <div className="glass rounded-lg p-4 border border-glass-border">
                  <h4 className="text-sm font-semibold text-text-primary mb-2">Business Info</h4>
                  <div className="space-y-1 text-sm">
                    <p><span className="text-text-secondary">Type:</span> {selectedPartner.business_type}</p>
                    <p><span className="text-text-secondary">Employees:</span> {selectedPartner.number_of_employees}</p>
                    <p><span className="text-text-secondary">Years in Business:</span> {selectedPartner.years_in_business}</p>
                    <p><span className="text-text-secondary">Est. Monthly Apps:</span> {selectedPartner.estimated_monthly_applications}</p>
                  </div>
                </div>
              </div>

              <div className="glass rounded-lg p-4 border border-glass-border">
                <h4 className="text-sm font-semibold text-text-primary mb-2">Admin Notes</h4>
                <textarea
                  className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-2 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                  rows="3"
                  placeholder="Add notes about this partner..."
                  defaultValue={selectedPartner.admin_notes || ''}
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-glass-border">
                <Button variant="success" size="sm" onClick={() => handleStatusUpdate(selectedPartner.id, 'active')}>
                  <Check className="w-4 h-4 mr-1" />
                  Activate
                </Button>
                <Button variant="danger" size="sm" onClick={() => handleStatusUpdate(selectedPartner.id, 'suspended')}>
                  <X className="w-4 h-4 mr-1" />
                  Suspend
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

export default AdminPartners;