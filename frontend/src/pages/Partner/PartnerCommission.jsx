// src/pages/Partner/PartnerCommission.jsx
import React, { useState, useEffect } from 'react';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import PartnerSidebar from './components/PartnerSidebar';
import PartnerHeader from './components/PartnerHeader';
import PartnerCommissionChart from './components/PartnerCommissionChart';
import { usePartner } from './hooks/usePartner';
import { 
  DollarSign, 
  TrendingUp, 
  Calendar,
  Download,
  ChevronDown,
  ArrowUpRight
} from 'lucide-react';

const PartnerCommission = () => {
  const { commissionData, loading, fetchCommissionData } = usePartner();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [period, setPeriod] = useState('monthly');

  useEffect(() => {
    fetchCommissionData(period);
  }, [period]);

  const summary = {
    totalEarned: commissionData?.total || 0,
    pending: commissionData?.pending || 0,
    paid: commissionData?.paid || 0,
    growth: '+15%',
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
              title="Commission"
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />

            <Container className="py-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="glass rounded-xl p-5 border border-glass-border">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-primary-400/20 text-primary-400">
                      <DollarSign className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">Total Earned</p>
                      <p className="text-2xl font-bold text-text-primary">${summary.totalEarned}</p>
                    </div>
                  </div>
                </div>

                <div className="glass rounded-xl p-5 border border-glass-border">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-yellow-400/20 text-yellow-400">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">Pending</p>
                      <p className="text-2xl font-bold text-text-primary">${summary.pending}</p>
                    </div>
                  </div>
                </div>

                <div className="glass rounded-xl p-5 border border-glass-border">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-secondary-400/20 text-secondary-400">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">Paid</p>
                      <p className="text-2xl font-bold text-text-primary">${summary.paid}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chart */}
              <div className="glass rounded-xl p-6 border border-glass-border mb-6">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <h3 className="text-sm font-semibold text-text-primary">Commission Overview</h3>
                  <div className="flex items-center gap-3">
                    <select
                      value={period}
                      onChange={(e) => setPeriod(e.target.value)}
                      className="glass rounded-lg px-3 py-1.5 text-sm border border-glass-border text-text-primary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                    >
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                      <option value="yearly">Yearly</option>
                    </select>
                    <button className="glass px-3 py-1.5 rounded-lg text-sm hover:bg-white/5 transition-colors flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      Export
                    </button>
                  </div>
                </div>
                <PartnerCommissionChart data={commissionData?.chartData} />
              </div>

              {/* Commission History */}
              <div className="glass rounded-xl p-6 border border-glass-border">
                <h3 className="text-sm font-semibold text-text-primary mb-4">Commission History</h3>
                {loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-400"></div>
                  </div>
                ) : commissionData?.history?.length > 0 ? (
                  <div className="space-y-3">
                    {commissionData.history.map((item, index) => (
                      <div key={index} className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${
                            item.status === 'paid' ? 'bg-secondary-400' : 'bg-yellow-400'
                          }`} />
                          <div>
                            <p className="text-sm text-text-primary">{item.description}</p>
                            <p className="text-xs text-text-secondary">
                              {new Date(item.date).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-sm font-semibold ${
                            item.status === 'paid' ? 'text-secondary-400' : 'text-yellow-400'
                          }`}>
                            ${item.amount}
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            item.status === 'paid' ? 'bg-secondary-400/20 text-secondary-400' : 'bg-yellow-400/20 text-yellow-400'
                          }`}>
                            {item.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-text-secondary">No commission history available</p>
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

export default PartnerCommission;