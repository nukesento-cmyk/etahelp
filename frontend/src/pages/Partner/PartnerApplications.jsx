// src/pages/Partner/PartnerApplications.jsx
import React, { useState, useEffect } from 'react';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import PartnerSidebar from './components/PartnerSidebar';
import PartnerHeader from './components/PartnerHeader';
import { usePartner } from './hooks/usePartner';
import { 
  FileText, 
  Search, 
  Filter, 
  Plus,
  Calendar,
  ChevronDown
} from 'lucide-react';
import toast from 'react-hot-toast';

const PartnerApplications = () => {
  const { applications, loading, fetchApplications, createApplication } = usePartner();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [filters, setFilters] = useState({
    status: '',
    dateRange: '',
    search: '',
  });

  useEffect(() => {
    fetchApplications(filters);
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleCreateApplication = () => {
    toast.info('Application form coming soon!');
  };

  return (
    <>
      <MetaTags page="partner" noIndex={true} />

      <div className="min-h-screen bg-background-primary">
        <div className="flex">
          <PartnerSidebar 
            isMobileOpen={isMobileMenuOpen}
            setIsMobileOpen={setIsMobileMenuOpen}
          />

          <div className="flex-1 min-h-screen lg:ml-64">
            <PartnerHeader 
              title="Applications"
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />

            <Container className="py-6">
              {/* Filters */}
              <div className="glass rounded-xl p-4 border border-glass-border mb-6">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex-1 min-w-[200px]">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search applications..."
                        className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-2 pl-10 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                        onChange={(e) => handleFilterChange('search', e.target.value)}
                      />
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                    </div>
                  </div>

                  <select
                    value={filters.status}
                    onChange={(e) => handleFilterChange('status', e.target.value)}
                    className="glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                  >
                    <option value="">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="submitted">Submitted</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>

                  <input
                    type="date"
                    value={filters.dateRange}
                    onChange={(e) => handleFilterChange('dateRange', e.target.value)}
                    className="glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                  />

                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleCreateApplication}
                    icon={<Plus className="w-4 h-4" />}
                    className="ml-auto"
                  >
                    New Application
                  </Button>
                </div>
              </div>

              {/* Applications List */}
              <div className="space-y-3">
                {loading ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-400"></div>
                  </div>
                ) : applications.length > 0 ? (
                  applications.map((app) => (
                    <div key={app.id} className="glass rounded-lg p-4 border border-glass-border hover:border-glass-border/50 transition-all duration-300">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h4 className="font-medium text-text-primary">
                            {app.first_name} {app.last_name}
                          </h4>
                          <div className="flex flex-wrap items-center gap-3 mt-1 text-sm">
                            <span className="text-text-secondary">{app.order_reference}</span>
                            <span className="text-text-secondary">•</span>
                            <span className="text-text-secondary">{app.email}</span>
                            <span className="text-text-secondary">•</span>
                            <span className="text-text-secondary">${app.total_price}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-xs px-2.5 py-1 rounded-full ${
                            app.status === 'approved' ? 'bg-secondary-400/20 text-secondary-400' :
                            app.status === 'rejected' ? 'bg-red-400/20 text-red-400' :
                            app.status === 'pending' ? 'bg-yellow-400/20 text-yellow-400' :
                            'bg-blue-400/20 text-blue-400'
                          }`}>
                            {app.status}
                          </span>
                          <button className="glass px-3 py-1.5 rounded-lg text-sm hover:bg-white/5 transition-colors">
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">📋</div>
                    <h3 className="text-xl font-semibold text-text-primary mb-2">No applications yet</h3>
                    <p className="text-text-secondary">Start submitting applications for your clients</p>
                    <button
                      onClick={handleCreateApplication}
                      className="text-primary-400 hover:text-primary-300 transition-colors text-sm mt-2"
                    >
                      Create your first application →
                    </button>
                  </div>
                )}
              </div>
            </Container>
          </div>
        </div>
      </div>
    </>
  );
};

export default PartnerApplications;