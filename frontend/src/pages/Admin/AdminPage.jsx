// src/pages/Admin/AdminPage.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import AdminStats from './components/AdminStats';
import AdminChart from './components/AdminChart';
import AdminActivityLog from './components/AdminActivityLog';
import { useAdmin } from './hooks/useAdmin';
import { 
  IconUsers, 
  IconFileText, 
  IconDollarSign, 
  IconTrendingUp,
  IconEye,
  IconCheckCircle,
  IconClock,
  IconAlertCircle
} from '../../components/icons';

const AdminPage = () => {
  const { stats, activities, loading, fetchDashboardData } = useAdmin();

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
      trend: 'up',
    },
    {
      title: 'Pending Applications',
      value: stats?.pendingApplications || 0,
      change: '-5%',
      icon: <IconClock className="w-6 h-6" />,
      color: 'warning',
      trend: 'down',
    },
    {
      title: 'Active Partners',
      value: stats?.activePartners || 0,
      change: '+8%',
      icon: <IconUsers className="w-6 h-6" />,
      color: 'success',
      trend: 'up',
    },
    {
      title: 'Revenue',
      value: `$${stats?.revenue || 0}`,
      change: '+15%',
      icon: <IconDollarSign className="w-6 h-6" />,
      color: 'accent',
      trend: 'up',
    },
  ];

  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Applications',
        data: stats?.weeklyData || [12, 19, 15, 22, 18, 14, 20],
        color: '#F59E0B',
      },
      {
        label: 'Revenue',
        data: stats?.weeklyRevenue || [240, 380, 300, 440, 360, 280, 400],
        color: '#4ADE80',
      },
    ],
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-400 mx-auto"></div>
          <p className="text-text-secondary mt-4">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <MetaTags page="admin" noIndex={true} />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
            <p className="text-text-secondary text-sm">Welcome back! Here's what's happening with your platform.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-text-secondary">
              Last updated: {new Date().toLocaleTimeString()}
            </span>
            <button 
              onClick={() => fetchDashboardData()}
              className="glass px-4 py-2 rounded-lg text-sm hover:bg-white/5 transition-colors"
            >
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary-400"></span>
                </span>
                Live
              </span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <AdminStats {...stat} />
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="glass rounded-xl p-6 border border-glass-border">
              <h3 className="text-sm font-semibold text-text-primary mb-4">Weekly Overview</h3>
              <AdminChart data={chartData} />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="glass rounded-xl p-6 border border-glass-border">
            <h3 className="text-sm font-semibold text-text-primary mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full glass p-3 rounded-lg text-left hover:bg-white/5 transition-colors flex items-center gap-3">
                <IconFileText className="w-5 h-5 text-primary-400" />
                <div>
                  <p className="text-sm font-medium text-text-primary">View Applications</p>
                  <p className="text-xs text-text-secondary">Manage all applications</p>
                </div>
              </button>
              <button className="w-full glass p-3 rounded-lg text-left hover:bg-white/5 transition-colors flex items-center gap-3">
                <IconUsers className="w-5 h-5 text-secondary-400" />
                <div>
                  <p className="text-sm font-medium text-text-primary">Manage Partners</p>
                  <p className="text-xs text-text-secondary">Approve and manage partners</p>
                </div>
              </button>
              <button className="w-full glass p-3 rounded-lg text-left hover:bg-white/5 transition-colors flex items-center gap-3">
                <IconFileText className="w-5 h-5 text-accent-300" />
                <div>
                  <p className="text-sm font-medium text-text-primary">Create Blog Post</p>
                  <p className="text-xs text-text-secondary">Write new content</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Activity Log */}
        <div className="glass rounded-xl p-6 border border-glass-border">
          <h3 className="text-sm font-semibold text-text-primary mb-4">Recent Activity</h3>
          <AdminActivityLog 
            activities={activities} 
            loading={loading}
            onRefresh={fetchDashboardData}
          />
        </div>
      </div>
    </>
  );
};

export default AdminPage;