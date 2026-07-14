// src/pages/Partner/PartnerApplicationDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import PartnerSidebar from './components/PartnerSidebar';
import PartnerHeader from './components/PartnerHeader';
import { 
  ArrowLeft,
  User,
  Mail,
  Phone,
  FileText,
  Calendar,
  DollarSign,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  Printer,
  MessageSquare,
  Share2
} from 'lucide-react';
import toast from 'react-hot-toast';

const PartnerApplicationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [application, setApplication] = useState(null);

  useEffect(() => {
    fetchApplication();
  }, [id]);

  const fetchApplication = async () => {
    setLoading(true);
    try {
      // Mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      setApplication({
        id: 1,
        order_reference: 'ETA-ABC123',
        first_name: 'John',
        last_name: 'Doe',
        email: 'john@example.com',
        phone: '+254 700 000 000',
        package: 'done_for_you',
        total_price: 79.00,
        status: 'approved',
        created_at: '2024-01-15T10:00:00Z',
        updated_at: '2024-01-16T14:30:00Z',
        client_name: 'John Doe',
        client_email: 'john@example.com',
        client_phone: '+254 700 000 000',
        commission: 11.85,
        notes: 'Application approved - all documents verified',
        documents: [
          { name: 'Passport.pdf', size: '2.4 MB' },
          { name: 'Driver_License.pdf', size: '1.8 MB' },
          { name: 'Utility_Bill.pdf', size: '0.9 MB' },
        ],
      });
    } catch (error) {
      toast.error('Failed to load application');
    } finally {
      setLoading(false);
    }
  };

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
      pending: <Clock className="w-5 h-5" />,
      processing: <Clock className="w-5 h-5 animate-spin" />,
      submitted: <FileText className="w-5 h-5" />,
      approved: <CheckCircle className="w-5 h-5" />,
      rejected: <AlertCircle className="w-5 h-5" />,
      needs_info: <AlertCircle className="w-5 h-5" />,
    };
    return icons[status] || icons.pending;
  };

  if (loading || !application) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-400"></div>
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
              title="Application Details"
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />

            <Container className="py-6">
              {/* Back Button */}
              <button
                onClick={() => navigate('/partner/applications')}
                className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Applications
              </button>

              <div className="space-y-6">
                {/* Header */}
                <div className="glass rounded-xl p-6 border border-glass-border">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h1 className="text-2xl font-bold text-text-primary">
                          {application.first_name} {application.last_name}
                        </h1>
                        <span className={`text-xs px-3 py-1 rounded-full flex items-center gap-1 ${getStatusColor(application.status)}`}>
                          {getStatusIcon(application.status)}
                          {application.status}
                        </span>
                      </div>
                      <p className="text-text-secondary mt-1">
                        Reference: {application.order_reference}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="secondary" size="sm" icon={<Download className="w-4 h-4" />}>
                        Download
                      </Button>
                      <Button variant="secondary" size="sm" icon={<Printer className="w-4 h-4" />}>
                        Print
                      </Button>
                      <Button variant="secondary" size="sm" icon={<Share2 className="w-4 h-4" />}>
                        Share
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Main Content */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Client Information */}
                    <div className="glass rounded-xl p-6 border border-glass-border">
                      <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
                        <User className="w-4 h-4 text-primary-400" />
                        Client Information
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-text-secondary">Full Name</p>
                          <p className="text-sm text-text-primary">{application.first_name} {application.last_name}</p>
                        </div>
                        <div>
                          <p className="text-xs text-text-secondary">Email</p>
                          <p className="text-sm text-text-primary">{application.email}</p>
                        </div>
                        <div>
                          <p className="text-xs text-text-secondary">Phone</p>
                          <p className="text-sm text-text-primary">{application.phone}</p>
                        </div>
                        <div>
                          <p className="text-xs text-text-secondary">Package</p>
                          <p className="text-sm text-text-primary capitalize">{application.package.replace('_', ' ')}</p>
                        </div>
                      </div>
                    </div>

                    {/* Application Details */}
                    <div className="glass rounded-xl p-6 border border-glass-border">
                      <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-primary-400" />
                        Application Details
                      </h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between py-2 border-b border-glass-border/50">
                          <span className="text-sm text-text-secondary">Order Reference</span>
                          <span className="text-sm text-text-primary font-mono">{application.order_reference}</span>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b border-glass-border/50">
                          <span className="text-sm text-text-secondary">Package Type</span>
                          <span className="text-sm text-text-primary capitalize">{application.package.replace('_', ' ')}</span>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b border-glass-border/50">
                          <span className="text-sm text-text-secondary">Total Price</span>
                          <span className="text-sm font-semibold text-text-primary">${application.total_price}</span>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b border-glass-border/50">
                          <span className="text-sm text-text-secondary">Commission Earned</span>
                          <span className="text-sm font-semibold text-secondary-400">${application.commission}</span>
                        </div>
                        <div className="flex items-center justify-between py-2">
                          <span className="text-sm text-text-secondary">Status</span>
                          <span className={`text-sm font-medium ${getStatusColor(application.status)}`}>
                            {application.status}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Documents */}
                    <div className="glass rounded-xl p-6 border border-glass-border">
                      <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-primary-400" />
                        Documents
                      </h3>
                      <div className="space-y-2">
                        {application.documents.map((doc, index) => (
                          <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
                            <div className="flex items-center gap-3">
                              <FileText className="w-4 h-4 text-text-secondary" />
                              <span className="text-sm text-text-primary">{doc.name}</span>
                              <span className="text-xs text-text-secondary">({doc.size})</span>
                            </div>
                            <button className="text-primary-400 hover:text-primary-300 transition-colors text-sm">
                              Download
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Notes */}
                    {application.notes && (
                      <div className="glass rounded-xl p-6 border border-glass-border">
                        <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-primary-400" />
                          Notes
                        </h3>
                        <p className="text-sm text-text-secondary">{application.notes}</p>
                      </div>
                    )}
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-6">
                    {/* Timeline */}
                    <div className="glass rounded-xl p-6 border border-glass-border">
                      <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary-400" />
                        Timeline
                      </h3>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-secondary-400 mt-1.5" />
                          <div>
                            <p className="text-sm text-text-primary">Application Approved</p>
                            <p className="text-xs text-text-secondary">
                              {new Date(application.updated_at).toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary-400 mt-1.5" />
                          <div>
                            <p className="text-sm text-text-primary">Application Submitted</p>
                            <p className="text-xs text-text-secondary">
                              {new Date(application.created_at).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="glass rounded-xl p-6 border border-glass-border">
                      <h3 className="text-sm font-semibold text-text-primary mb-4">Actions</h3>
                      <div className="space-y-2">
                        {application.status === 'pending' && (
                          <>
                            <Button variant="success" className="w-full">
                              Approve Application
                            </Button>
                            <Button variant="danger" className="w-full">
                              Reject Application
                            </Button>
                          </>
                        )}
                        {application.status === 'needs_info' && (
                          <Button variant="primary" className="w-full">
                            Request Information
                          </Button>
                        )}
                        <Button variant="secondary" className="w-full" icon={<MessageSquare className="w-4 h-4" />}>
                          Send Message
                        </Button>
                        <Button variant="secondary" className="w-full" icon={<Download className="w-4 h-4" />}>
                          Download Summary
                        </Button>
                      </div>
                    </div>

                    {/* Commission Card */}
                    <div className="glass rounded-xl p-6 border border-glass-border bg-gradient-to-br from-primary-400/5 to-secondary-400/5">
                      <div className="text-center">
                        <p className="text-sm text-text-secondary">Commission Earned</p>
                        <p className="text-3xl font-bold gradient-text mt-1">${application.commission}</p>
                        <p className="text-xs text-text-secondary mt-2">
                          Based on ${application.total_price} total price
                        </p>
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

export default PartnerApplicationDetail;