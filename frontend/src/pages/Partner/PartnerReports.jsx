// src/pages/Partner/PartnerReports.jsx
import React, { useState, useEffect } from 'react';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import PartnerSidebar from './components/PartnerSidebar';
import PartnerHeader from './components/PartnerHeader';
import { usePartner } from './hooks/usePartner';
import { 
  BarChart3, 
  Download, 
  Calendar,
  Filter,
  TrendingUp,
  Users,
  DollarSign,
  FileText,
  ChevronDown,
  Printer,
  Mail,
  PieChart
} from 'lucide-react';
import toast from 'react-hot-toast';

const PartnerReports = () => {
  const { stats, loading, fetchDashboardData } = usePartner();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [reportType, setReportType] = useState('overview');
  const [dateRange, setDateRange] = useState({
    start: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const reportOptions = [
    { value: 'overview', label: 'Overview Report' },
    { value: 'applications', label: 'Applications Report' },
    { value: 'commission', label: 'Commission Report' },
    { value: 'clients', label: 'Client Report' },
    { value: 'performance', label: 'Performance Report' },
  ];

  const handleExport = (format) => {
    toast.success(`Exporting ${format.toUpperCase()} report...`);
  };

  const handleGenerateReport = () => {
    toast.success('Report generated successfully!');
  };

  // Mock data for charts
  const performanceData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    applications: [12, 19, 15, 22, 27, 32],
    revenue: [900, 1400, 1200, 1800, 2200, 2500],
    approvalRate: [85, 88, 90, 92, 94, 96],
  };

  const topPerformingClients = [
    { name: 'Sarah Johnson', applications: 12, revenue: 948 },
    { name: 'Michael Brown', applications: 8, revenue: 632 },
    { name: 'Emma Wilson', applications: 6, revenue: 474 },
    { name: 'James Taylor', applications: 5, revenue: 395 },
  ];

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
              title="Reports & Analytics"
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />

            <Container className="py-6">
              {/* Report Controls */}
              <div className="glass rounded-xl p-4 border border-glass-border mb-6">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-text-secondary" />
                    <span className="text-sm font-medium text-text-primary">Report Type:</span>
                    <select
                      value={reportType}
                      onChange={(e) => setReportType(e.target.value)}
                      className="glass rounded-lg px-3 py-1.5 text-sm border border-glass-border text-text-primary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                    >
                      {reportOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-text-secondary" />
                    <input
                      type="date"
                      value={dateRange.start}
                      onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                      className="glass rounded-lg px-3 py-1.5 text-sm border border-glass-border text-text-primary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                    />
                    <span className="text-text-secondary">to</span>
                    <input
                      type="date"
                      value={dateRange.end}
                      onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                      className="glass rounded-lg px-3 py-1.5 text-sm border border-glass-border text-text-primary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                    />
                  </div>

                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleGenerateReport}
                    className="ml-auto"
                  >
                    Generate Report
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-glass-border">
                  <span className="text-sm text-text-secondary">Export as:</span>
                  <button
                    onClick={() => handleExport('pdf')}
                    className="glass px-3 py-1.5 rounded-lg text-sm hover:bg-white/5 transition-colors flex items-center gap-1"
                  >
                    <Download className="w-4 h-4" />
                    PDF
                  </button>
                  <button
                    onClick={() => handleExport('csv')}
                    className="glass px-3 py-1.5 rounded-lg text-sm hover:bg-white/5 transition-colors flex items-center gap-1"
                  >
                    <Download className="w-4 h-4" />
                    CSV
                  </button>
                  <button
                    onClick={() => handleExport('excel')}
                    className="glass px-3 py-1.5 rounded-lg text-sm hover:bg-white/5 transition-colors flex items-center gap-1"
                  >
                    <Download className="w-4 h-4" />
                    Excel
                  </button>
                  <button
                    className="glass px-3 py-1.5 rounded-lg text-sm hover:bg-white/5 transition-colors flex items-center gap-1 ml-auto"
                  >
                    <Printer className="w-4 h-4" />
                    Print
                  </button>
                  <button
                    className="glass px-3 py-1.5 rounded-lg text-sm hover:bg-white/5 transition-colors flex items-center gap-1"
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </button>
                </div>
              </div>

              {/* Report Content */}
              <div className="space-y-6">
                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="glass rounded-xl p-4 border border-glass-border">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary-400/10 text-primary-400">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-text-secondary">Total Applications</p>
                        <p className="text-xl font-bold text-text-primary">{stats?.totalApplications || 0}</p>
                      </div>
                    </div>
                  </div>
                  <div className="glass rounded-xl p-4 border border-glass-border">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-secondary-400/10 text-secondary-400">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-text-secondary">Active Clients</p>
                        <p className="text-xl font-bold text-text-primary">{stats?.activeClients || 0}</p>
                      </div>
                    </div>
                  </div>
                  <div className="glass rounded-xl p-4 border border-glass-border">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-accent-300/10 text-accent-300">
                        <DollarSign className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-text-secondary">Total Revenue</p>
                        <p className="text-xl font-bold text-text-primary">${stats?.commissionEarned || 0}</p>
                      </div>
                    </div>
                  </div>
                  <div className="glass rounded-xl p-4 border border-glass-border">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-yellow-400/10 text-yellow-400">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-text-secondary">Approval Rate</p>
                        <p className="text-xl font-bold text-text-primary">{stats?.approvalRate || 0}%</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Application Trends */}
                  <div className="glass rounded-xl p-6 border border-glass-border">
                    <h3 className="text-sm font-semibold text-text-primary mb-4">Application Trends</h3>
                    <div className="h-48 flex items-end justify-between gap-2">
                      {performanceData.labels.map((label, index) => {
                        const height = (performanceData.applications[index] / Math.max(...performanceData.applications)) * 100;
                        return (
                          <div key={index} className="flex-1 flex flex-col items-center gap-1">
                            <div 
                              className="w-full max-w-12 bg-gradient-to-t from-primary-400 to-secondary-400 rounded-t-lg transition-all duration-500"
                              style={{ height: `${height}%` }}
                            >
                              <div className="w-full h-full opacity-0 hover:opacity-100 transition-opacity glass px-1 py-0.5 rounded text-xs text-text-primary text-center -mt-6">
                                {performanceData.applications[index]}
                              </div>
                            </div>
                            <span className="text-xs text-text-secondary">{label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Revenue Trends */}
                  <div className="glass rounded-xl p-6 border border-glass-border">
                    <h3 className="text-sm font-semibold text-text-primary mb-4">Revenue Trends</h3>
                    <div className="h-48 flex items-end justify-between gap-2">
                      {performanceData.labels.map((label, index) => {
                        const height = (performanceData.revenue[index] / Math.max(...performanceData.revenue)) * 100;
                        return (
                          <div key={index} className="flex-1 flex flex-col items-center gap-1">
                            <div 
                              className="w-full max-w-12 bg-gradient-to-t from-accent-300 to-accent-400 rounded-t-lg transition-all duration-500"
                              style={{ height: `${height}%` }}
                            >
                              <div className="w-full h-full opacity-0 hover:opacity-100 transition-opacity glass px-1 py-0.5 rounded text-xs text-text-primary text-center -mt-6">
                                ${performanceData.revenue[index]}
                              </div>
                            </div>
                            <span className="text-xs text-text-secondary">{label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Top Performing Clients */}
                <div className="glass rounded-xl p-6 border border-glass-border">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-text-primary">Top Performing Clients</h3>
                    <button className="text-xs text-primary-400 hover:text-primary-300 transition-colors">
                      View All →
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-glass-border">
                          <th className="text-left text-xs font-medium text-text-secondary pb-3">Client</th>
                          <th className="text-left text-xs font-medium text-text-secondary pb-3">Applications</th>
                          <th className="text-left text-xs font-medium text-text-secondary pb-3">Revenue</th>
                          <th className="text-right text-xs font-medium text-text-secondary pb-3">Performance</th>
                        </tr>
                      </thead>
                      <tbody>
                        {topPerformingClients.map((client, index) => (
                          <tr key={index} className="border-b border-glass-border/50 last:border-0">
                            <td className="py-3 text-sm text-text-primary">{client.name}</td>
                            <td className="py-3 text-sm text-text-secondary">{client.applications}</td>
                            <td className="py-3 text-sm text-text-primary">${client.revenue}</td>
                            <td className="py-3 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <div className="w-16 h-1.5 rounded-full bg-glass-border overflow-hidden">
                                  <div 
                                    className="h-full rounded-full bg-gradient-to-r from-primary-400 to-secondary-400"
                                    style={{ width: `${(client.applications / 12) * 100}%` }}
                                  />
                                </div>
                                <span className="text-xs text-text-secondary">
                                  {Math.round((client.applications / 12) * 100)}%
                                </span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass rounded-xl p-6 border border-glass-border">
                    <h3 className="text-sm font-semibold text-text-primary mb-4">Application Status</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-text-secondary">Approved</span>
                        <span className="text-sm font-medium text-secondary-400">64%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-glass-border">
                        <div className="h-full rounded-full bg-secondary-400" style={{ width: '64%' }} />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-text-secondary">Pending</span>
                        <span className="text-sm font-medium text-yellow-400">18%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-glass-border">
                        <div className="h-full rounded-full bg-yellow-400" style={{ width: '18%' }} />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-text-secondary">Rejected</span>
                        <span className="text-sm font-medium text-red-400">12%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-glass-border">
                        <div className="h-full rounded-full bg-red-400" style={{ width: '12%' }} />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-text-secondary">Processing</span>
                        <span className="text-sm font-medium text-blue-400">6%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-glass-border">
                        <div className="h-full rounded-full bg-blue-400" style={{ width: '6%' }} />
                      </div>
                    </div>
                  </div>

                  <div className="glass rounded-xl p-6 border border-glass-border">
                    <h3 className="text-sm font-semibold text-text-primary mb-4">Commission Breakdown</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-text-secondary">Paid</span>
                        <span className="text-sm font-medium text-secondary-400">$10,000</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-glass-border">
                        <div className="h-full rounded-full bg-secondary-400" style={{ width: '80%' }} />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-text-secondary">Pending</span>
                        <span className="text-sm font-medium text-yellow-400">$2,450</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-glass-border">
                        <div className="h-full rounded-full bg-yellow-400" style={{ width: '20%' }} />
                      </div>
                      <div className="mt-4 pt-4 border-t border-glass-border">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-text-primary">Total Commission</span>
                          <span className="text-lg font-bold text-text-primary">$12,450</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Container>
          </div>
        </div>
      </div>
    </>
  );
};

export default PartnerReports;