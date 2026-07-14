// src/pages/Partner/PartnerClients.jsx
import React, { useState, useEffect } from 'react';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import PartnerSidebar from './components/PartnerSidebar';
import PartnerHeader from './components/PartnerHeader';
import { usePartner } from './hooks/usePartner';
import { 
  Users, 
  Search, 
  Plus,
  Mail,
  Phone,
  Calendar,
  ArrowRight
} from 'lucide-react';

const PartnerClients = () => {
  const { clients, loading, fetchClients, addClient } = usePartner();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchClients({ search });
  }, [search]);

  const handleAddClient = () => {
    // In a real app, open modal or navigate to add client form
    alert('Add client functionality coming soon!');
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
              title="Clients"
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />

            <Container className="py-6">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex-1 min-w-[200px]">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search clients..."
                      className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-2 pl-10 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                      onChange={(e) => setSearch(e.target.value)}
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                  </div>
                </div>
                <Button
                  variant="primary"
                  onClick={handleAddClient}
                  icon={<Plus className="w-4 h-4" />}
                >
                  Add Client
                </Button>
              </div>

              {/* Clients Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {loading ? (
                  <div className="col-span-full flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-400"></div>
                  </div>
                ) : clients.length > 0 ? (
                  clients.map((client) => (
                    <div key={client.id} className="glass rounded-xl p-5 border border-glass-border hover:border-glass-border/50 transition-all duration-300 group">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary-400/20 flex items-center justify-center text-primary-400 font-bold text-lg flex-shrink-0">
                          {client.name?.charAt(0) || 'C'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-text-primary group-hover:text-primary-400 transition-colors">
                            {client.name}
                          </h4>
                          <div className="space-y-1 mt-1 text-sm">
                            <p className="flex items-center gap-2 text-text-secondary">
                              <Mail className="w-3 h-3" />
                              {client.email}
                            </p>
                            <p className="flex items-center gap-2 text-text-secondary">
                              <Phone className="w-3 h-3" />
                              {client.phone}
                            </p>
                            <p className="flex items-center gap-2 text-text-secondary">
                              <Calendar className="w-3 h-3" />
                              {new Date(client.created_at).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 mt-3">
                            <span className="text-xs bg-secondary-400/20 text-secondary-400 px-2 py-0.5 rounded-full">
                              {client.application_count || 0} applications
                            </span>
                            <button className="ml-auto text-primary-400 hover:text-primary-300 transition-colors">
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full text-center py-12">
                    <div className="text-6xl mb-4">👥</div>
                    <h3 className="text-xl font-semibold text-text-primary mb-2">No clients yet</h3>
                    <p className="text-text-secondary">Start adding your clients to manage their applications</p>
                    <button
                      onClick={handleAddClient}
                      className="text-primary-400 hover:text-primary-300 transition-colors text-sm mt-2"
                    >
                      Add your first client →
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

export default PartnerClients;