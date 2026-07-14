// src/pages/Partner/PartnerSettings.jsx
import React, { useState } from 'react';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import PartnerSidebar from './components/PartnerSidebar';
import PartnerHeader from './components/PartnerHeader';
import { 
  Settings,
  User,
  Bell,
  Shield,
  Palette,
  Link,
  DollarSign,
  Mail,
  Phone,
  MapPin,
  Globe,
  Lock,
  Eye,
  EyeOff,
  Save,
  Upload,
  Trash2,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

const PartnerSettings = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form state
  const [profileForm, setProfileForm] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@company.com',
    phone: '+254 700 000 000',
    company: 'Tech Solutions Ltd',
    position: 'Partner Manager',
    bio: 'Experienced partner manager with 5+ years in the industry.',
    website: 'https://techsolutions.com',
    address: '123 Business Park, Nairobi, Kenya',
  });

  const [notificationSettings, setNotificationSettings] = useState({
    applicationUpdates: true,
    commissionAlerts: true,
    clientActivity: true,
    marketingEmails: false,
    weeklyReports: true,
    systemNotifications: true,
  });

  const [commissionSettings, setCommissionSettings] = useState({
    commissionRate: 15,
    paymentMethod: 'bank_transfer',
    bankName: 'Equity Bank',
    accountNumber: '1234567890',
    accountName: 'Tech Solutions Ltd',
    currency: 'USD',
    minimumPayout: 100,
  });

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    sessionTimeout: 30,
    emailNotifications: true,
    loginAlerts: true,
  });

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleNotificationUpdate = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Notification preferences updated!');
    } catch (error) {
      toast.error('Failed to update preferences');
    } finally {
      setLoading(false);
    }
  };

  const handleCommissionUpdate = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Commission settings updated!');
    } catch (error) {
      toast.error('Failed to update commission settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSecurityUpdate = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Security settings updated!');
    } catch (error) {
      toast.error('Failed to update security settings');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
    { id: 'commission', label: 'Commission', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'security', label: 'Security', icon: <Shield className="w-4 h-4" /> },
    { id: 'appearance', label: 'Appearance', icon: <Palette className="w-4 h-4" /> },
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
              title="Settings"
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />

            <Container className="py-6">
              {/* Tabs */}
              <div className="glass rounded-xl p-1 border border-glass-border mb-6 overflow-x-auto">
                <div className="flex gap-1 min-w-max">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`
                        px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                        flex items-center gap-2
                        ${activeTab === tab.id 
                          ? 'bg-primary-400/20 text-primary-400' 
                          : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                        }
                      `}
                    >
                      {tab.icon}
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="max-w-4xl">
                {/* Profile Tab */}
                {activeTab === 'profile' && (
                  <div className="glass rounded-xl p-6 border border-glass-border">
                    <h2 className="text-lg font-semibold text-text-primary mb-6">Profile Settings</h2>
                    
                    <form onSubmit={handleProfileUpdate} className="space-y-6">
                      {/* Avatar */}
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <div className="w-20 h-20 rounded-full bg-primary-400/20 flex items-center justify-center text-2xl font-bold text-primary-400">
                            JD
                          </div>
                          <button 
                            type="button"
                            className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-primary-400 text-white hover:bg-primary-300 transition-colors"
                          >
                            <Upload className="w-3 h-3" />
                          </button>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-text-primary">Profile Photo</p>
                          <p className="text-xs text-text-secondary">JPG, PNG or GIF. Max 5MB</p>
                          <button 
                            type="button"
                            className="text-xs text-primary-400 hover:text-primary-300 transition-colors mt-1"
                          >
                            Remove Photo
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-text-primary mb-1">
                            First Name
                          </label>
                          <input
                            type="text"
                            value={profileForm.firstName}
                            onChange={(e) => setProfileForm(prev => ({ ...prev, firstName: e.target.value }))}
                            className="w-full glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-text-primary mb-1">
                            Last Name
                          </label>
                          <input
                            type="text"
                            value={profileForm.lastName}
                            onChange={(e) => setProfileForm(prev => ({ ...prev, lastName: e.target.value }))}
                            className="w-full glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-text-primary mb-1">
                            Email Address
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                            <input
                              type="email"
                              value={profileForm.email}
                              onChange={(e) => setProfileForm(prev => ({ ...prev, email: e.target.value }))}
                              className="w-full glass rounded-lg px-4 py-2 pl-10 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-text-primary mb-1">
                            Phone Number
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                            <input
                              type="tel"
                              value={profileForm.phone}
                              onChange={(e) => setProfileForm(prev => ({ ...prev, phone: e.target.value }))}
                              className="w-full glass rounded-lg px-4 py-2 pl-10 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-text-primary mb-1">
                            Company
                          </label>
                          <input
                            type="text"
                            value={profileForm.company}
                            onChange={(e) => setProfileForm(prev => ({ ...prev, company: e.target.value }))}
                            className="w-full glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-text-primary mb-1">
                            Position
                          </label>
                          <input
                            type="text"
                            value={profileForm.position}
                            onChange={(e) => setProfileForm(prev => ({ ...prev, position: e.target.value }))}
                            className="w-full glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1">
                          Bio
                        </label>
                        <textarea
                          rows="3"
                          value={profileForm.bio}
                          onChange={(e) => setProfileForm(prev => ({ ...prev, bio: e.target.value }))}
                          className="w-full glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none resize-none"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1">
                          Website
                        </label>
                        <div className="relative">
                          <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                          <input
                            type="url"
                            value={profileForm.website}
                            onChange={(e) => setProfileForm(prev => ({ ...prev, website: e.target.value }))}
                            className="w-full glass rounded-lg px-4 py-2 pl-10 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1">
                          Address
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-3 w-4 h-4 text-text-secondary" />
                          <input
                            type="text"
                            value={profileForm.address}
                            onChange={(e) => setProfileForm(prev => ({ ...prev, address: e.target.value }))}
                            className="w-full glass rounded-lg px-4 py-2 pl-10 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        variant="primary"
                        loading={loading}
                        icon={<Save className="w-4 h-4" />}
                        className="w-full md:w-auto"
                      >
                        Save Changes
                      </Button>
                    </form>
                  </div>
                )}

                {/* Notifications Tab */}
                {activeTab === 'notifications' && (
                  <div className="glass rounded-xl p-6 border border-glass-border">
                    <h2 className="text-lg font-semibold text-text-primary mb-6">Notification Preferences</h2>
                    
                    <div className="space-y-4">
                      {Object.entries(notificationSettings).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
                          <div>
                            <p className="text-sm font-medium text-text-primary">
                              {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                            </p>
                            <p className="text-xs text-text-secondary">
                              Receive notifications for {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={value}
                              onChange={() => setNotificationSettings(prev => ({ ...prev, [key]: !prev[key] }))}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-glass-border rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-400"></div>
                          </label>
                        </div>
                      ))}

                      <Button
                        variant="primary"
                        onClick={handleNotificationUpdate}
                        loading={loading}
                        icon={<Save className="w-4 h-4" />}
                        className="w-full md:w-auto mt-4"
                      >
                        Save Preferences
                      </Button>
                    </div>
                  </div>
                )}

                {/* Commission Tab */}
                {activeTab === 'commission' && (
                  <div className="glass rounded-xl p-6 border border-glass-border">
                    <h2 className="text-lg font-semibold text-text-primary mb-6">Commission Settings</h2>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1">
                          Commission Rate (%)
                        </label>
                        <input
                          type="number"
                          value={commissionSettings.commissionRate}
                          onChange={(e) => setCommissionSettings(prev => ({ ...prev, commissionRate: parseFloat(e.target.value) }))}
                          className="w-full max-w-xs glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1">
                          Payment Method
                        </label>
                        <select
                          value={commissionSettings.paymentMethod}
                          onChange={(e) => setCommissionSettings(prev => ({ ...prev, paymentMethod: e.target.value }))}
                          className="w-full max-w-xs glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                        >
                          <option value="bank_transfer">Bank Transfer</option>
                          <option value="paypal">PayPal</option>
                          <option value="stripe">Stripe</option>
                          <option value="mpesa">M-Pesa</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1">
                          Bank Name
                        </label>
                        <input
                          type="text"
                          value={commissionSettings.bankName}
                          onChange={(e) => setCommissionSettings(prev => ({ ...prev, bankName: e.target.value }))}
                          className="w-full max-w-xs glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1">
                          Account Number
                        </label>
                        <input
                          type="text"
                          value={commissionSettings.accountNumber}
                          onChange={(e) => setCommissionSettings(prev => ({ ...prev, accountNumber: e.target.value }))}
                          className="w-full max-w-xs glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1">
                          Account Name
                        </label>
                        <input
                          type="text"
                          value={commissionSettings.accountName}
                          onChange={(e) => setCommissionSettings(prev => ({ ...prev, accountName: e.target.value }))}
                          className="w-full max-w-xs glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1">
                          Currency
                        </label>
                        <select
                          value={commissionSettings.currency}
                          onChange={(e) => setCommissionSettings(prev => ({ ...prev, currency: e.target.value }))}
                          className="w-full max-w-xs glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                        >
                          <option value="USD">USD</option>
                          <option value="EUR">EUR</option>
                          <option value="GBP">GBP</option>
                          <option value="KES">KES</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1">
                          Minimum Payout ($)
                        </label>
                        <input
                          type="number"
                          value={commissionSettings.minimumPayout}
                          onChange={(e) => setCommissionSettings(prev => ({ ...prev, minimumPayout: parseFloat(e.target.value) }))}
                          className="w-full max-w-xs glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                        />
                      </div>

                      <Button
                        variant="primary"
                        onClick={handleCommissionUpdate}
                        loading={loading}
                        icon={<Save className="w-4 h-4" />}
                        className="w-full md:w-auto"
                      >
                        Save Commission Settings
                      </Button>
                    </div>
                  </div>
                )}

                {/* Security Tab */}
                {activeTab === 'security' && (
                  <div className="glass rounded-xl p-6 border border-glass-border">
                    <h2 className="text-lg font-semibold text-text-primary mb-6">Security Settings</h2>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-sm font-medium text-text-primary mb-3">Change Password</h3>
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm text-text-secondary mb-1">Current Password</label>
                            <div className="relative">
                              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                              <input
                                type={showPassword ? 'text' : 'password'}
                                className="w-full max-w-xs glass rounded-lg px-4 py-2 pl-10 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                                placeholder="Enter current password"
                              />
                              <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors"
                              >
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              </button>
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm text-text-secondary mb-1">New Password</label>
                            <div className="relative">
                              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                              <input
                                type={showPassword ? 'text' : 'password'}
                                className="w-full max-w-xs glass rounded-lg px-4 py-2 pl-10 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                                placeholder="Enter new password"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm text-text-secondary mb-1">Confirm New Password</label>
                            <div className="relative">
                              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                              <input
                                type={showPassword ? 'text' : 'password'}
                                className="w-full max-w-xs glass rounded-lg px-4 py-2 pl-10 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                                placeholder="Confirm new password"
                              />
                            </div>
                          </div>
                          <Button variant="primary" size="sm">
                            Update Password
                          </Button>
                        </div>
                      </div>

                      <div className="border-t border-glass-border pt-6">
                        <h3 className="text-sm font-medium text-text-primary mb-3">Two-Factor Authentication</h3>
                        <div className="flex items-center justify-between p-3 rounded-lg bg-glass-background">
                          <div>
                            <p className="text-sm text-text-primary">Enable 2FA</p>
                            <p className="text-xs text-text-secondary">Add an extra layer of security to your account</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={securitySettings.twoFactorAuth}
                              onChange={() => setSecuritySettings(prev => ({ ...prev, twoFactorAuth: !prev.twoFactorAuth }))}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-glass-border rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-400"></div>
                          </label>
                        </div>
                      </div>

                      <div className="border-t border-glass-border pt-6">
                        <h3 className="text-sm font-medium text-text-primary mb-3">Session Management</h3>
                        <div>
                          <label className="block text-sm text-text-secondary mb-1">Session Timeout (minutes)</label>
                          <input
                            type="number"
                            value={securitySettings.sessionTimeout}
                            onChange={(e) => setSecuritySettings(prev => ({ ...prev, sessionTimeout: parseInt(e.target.value) }))}
                            className="w-full max-w-xs glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                          />
                        </div>
                        <Button 
                          variant="secondary" 
                          size="sm" 
                          className="mt-3"
                          onClick={() => {
                            toast.success('All sessions cleared');
                          }}
                        >
                          Clear All Sessions
                        </Button>
                      </div>

                      <div className="border-t border-glass-border pt-6">
                        <h3 className="text-sm font-medium text-text-primary mb-3">Danger Zone</h3>
                        <div className="space-y-3">
                          <button
                            className="w-full md:w-auto px-4 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors flex items-center gap-2"
                            onClick={() => {
                              if (confirm('Are you sure you want to deactivate your account? This action cannot be undone.')) {
                                toast.error('Account deactivation requested');
                              }
                            }}
                          >
                            <Trash2 className="w-4 h-4" />
                            Deactivate Account
                          </button>
                        </div>
                      </div>

                      <Button
                        variant="primary"
                        onClick={handleSecurityUpdate}
                        loading={loading}
                        icon={<Save className="w-4 h-4" />}
                        className="w-full md:w-auto"
                      >
                        Save Security Settings
                      </Button>
                    </div>
                  </div>
                )}

                {/* Appearance Tab */}
                {activeTab === 'appearance' && (
                  <div className="glass rounded-xl p-6 border border-glass-border">
                    <h2 className="text-lg font-semibold text-text-primary mb-6">Appearance Settings</h2>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-sm font-medium text-text-primary mb-3">Theme</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {['dark', 'light', 'system', 'glass'].map((theme) => (
                            <button
                              key={theme}
                              className={`p-4 rounded-lg border-2 transition-all ${
                                theme === 'dark' 
                                  ? 'border-primary-400 bg-primary-400/10' 
                                  : 'border-glass-border hover:border-primary-400/50'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <div className={`w-4 h-4 rounded-full ${
                                  theme === 'dark' ? 'bg-primary-400' : 'bg-text-secondary'
                                }`} />
                                <span className="text-sm capitalize text-text-primary">{theme}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-text-primary mb-3">Accent Color</h3>
                        <div className="flex gap-3">
                          {['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'].map((color) => (
                            <button
                              key={color}
                              className="w-10 h-10 rounded-full border-2 border-transparent hover:border-glass-border transition-all"
                              style={{ backgroundColor: color }}
                              onClick={() => toast.success(`Accent color changed to ${color}`)}
                            />
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-text-primary mb-3">Sidebar Style</h3>
                        <div className="flex gap-4">
                          {['default', 'compact', 'expanded'].map((style) => (
                            <button
                              key={style}
                              className={`px-4 py-2 rounded-lg border transition-all ${
                                style === 'default' 
                                  ? 'border-primary-400 bg-primary-400/10' 
                                  : 'border-glass-border hover:border-primary-400/50'
                              }`}
                            >
                              <span className="text-sm capitalize text-text-primary">{style}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <Button
                        variant="primary"
                        onClick={() => toast.success('Appearance settings saved!')}
                        icon={<Save className="w-4 h-4" />}
                        className="w-full md:w-auto"
                      >
                        Save Appearance
                      </Button>
                    </div>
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

export default PartnerSettings;