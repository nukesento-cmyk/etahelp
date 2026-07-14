// src/pages/Partner/PartnerDashboard.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import PartnerSidebar from './components/PartnerSidebar';
import PartnerHeader from './components/PartnerHeader';
import PartnerStats from './components/PartnerStats';
import PartnerCommissionChart from './components/PartnerCommissionChart';
import PartnerApplicationCard from './components/PartnerApplicationCard';
import { usePartner } from './hooks/usePartner';
import {
  IconUsers,
  IconFileText,
  IconDollarSign,
  IconTrendingUp,
  IconArrowRight,
  IconPlus,
  IconClock,
  IconCheckCircle,
  IconAlertCircle,
  IconCalendar
} from '../../components/icons';
import toast from 'react-hot-toast';

const PartnerDashboard = () => {
  const { 
    stats, 
    recentApplications, 
    loading, 
    fetchDashboardData,
    createApplication 
  } = usePartner();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const statCards = [
    {
      title: 'Total Applications',
      value: stats?.totalApplications || 0,
      change: '+12%',
      icon: <IconFileText className="w-6 h-6" />,
      color: 'primary',
    },
    {
      title: 'Active Clients',
      value: stats?.activeClients || 0,
      change: '+8%',
      icon: <IconUsers className="w-6 h-6" />,
      color: 'secondary',
    },
    {
      title: 'Commission Earned',
      value: `$${stats?.commissionEarned || 0}`,
      change: '+15%',
      icon: <IconDollarSign className="w-6 h-6" />,
      color: 'accent',
    },
    {
      title: 'Approval Rate',
      value: `${stats?.approvalRate || 0}%`,
      change: '+5%',
      icon: <IconTrendingUp className="w-6 h-6" />,
      color: 'success',
    },
  ];

  const handleCreateApplication = async () => {
    toast.info('Application form coming soon!');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <IconLoader className="w-12 h-12 animate-spin text-primary-400 mx-auto" />
          <p className="text-text-secondary mt-4">Loading dashboard...</p>
        </div>
      </div>
    );
  }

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
              title="Dashboard"
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />

            <Container className="py-6">
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {statCards.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <PartnerStats {...stat} />
                  </motion.div>
                ))}
              </div>

              {/* Charts and Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="lg:col-span-2">
                  <div className="glass rounded-xl p-6 border border-glass-border">
                    <h3 className="text-sm font-semibold text-text-primary mb-4">Commission Overview</h3>
                    <PartnerCommissionChart data={stats?.commissionData} />
                  </div>
                </div>

                <div className="glass rounded-xl p-6 border border-glass-border">
                  <h3 className="text-sm font-semibold text-text-primary mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <button
                      onClick={handleCreateApplication}
                      className="w-full glass p-3 rounded-lg text-left hover:bg-white/5 transition-colors flex items-center gap-3 group"
                    >
                      <div className="p-2 rounded-lg bg-primary-400/20 text-primary-400 group-hover:bg-primary-400/30 transition-colors">
                        <IconPlus className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text-primary">New Application</p>
                        <p className="text-xs text-text-secondary">Submit for a client</p>
                      </div>
                      <IconArrowRight className="w-4 h-4 text-text-secondary ml-auto group-hover:text-primary-400 transition-colors" />
                    </button>

                    <button className="w-full glass p-3 rounded-lg text-left hover:bg-white/5 transition-colors flex items-center gap-3 group">
                      <div className="p-2 rounded-lg bg-secondary-400/20 text-secondary-400 group-hover:bg-secondary-400/30 transition-colors">
                        <IconUsers className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text-primary">View Clients</p>
                        <p className="text-xs text-text-secondary">Manage your clients</p>
                      </div>
                      <IconArrowRight className="w-4 h-4 text-text-secondary ml-auto group-hover:text-secondary-400 transition-colors" />
                    </button>

                    <button className="w-full glass p-3 rounded-lg text-left hover:bg-white/5 transition-colors flex items-center gap-3 group">
                      <div className="p-2 rounded-lg bg-accent-300/20 text-accent-300 group-hover:bg-accent-300/30 transition-colors">
                        <IconDollarSign className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text-primary">Commission Report</p>
                        <p className="text-xs text-text-secondary">View earnings</p>
                      </div>
                      <IconArrowRight className="w-4 h-4 text-text-secondary ml-auto group-hover:text-accent-300 transition-colors" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Recent Applications */}
              <div className="glass rounded-xl p-6 border border-glass-border">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-text-primary">Recent Applications</h3>
                  <Link 
                    to="/partner/applications"
                    className="text-sm text-primary-400 hover:text-primary-300 transition-colors flex items-center gap-1"
                  >
                    View All <IconArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="space-y-3">
                  {recentApplications.length > 0 ? (
                    recentApplications.map((app) => (
                      <PartnerApplicationCard key={app.id} application={app} />
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <div className="text-4xl mb-2">📝</div>
                      <p className="text-text-secondary">No recent applications</p>
                      <button 
                        onClick={handleCreateApplication}
                        className="text-primary-400 hover:text-primary-300 transition-colors text-sm mt-2"
                      >
                        Create your first application →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </Container>
          </div>
        </div>
      </div>
    </>
  );
};

export default PartnerDashboard;