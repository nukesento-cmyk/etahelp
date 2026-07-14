// src/pages/Admin/AdminSettings.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { 
  IconSettings, 
  IconSave, 
  IconRefresh, 
  IconCheckCircle,
  IconAlertCircle,
  IconLoader,
  IconEye,
  IconEyeOff,
  IconGlobe,
  IconMail,
  IconPhone,
  IconMapPin,
  IconUser,
  IconLock,
  IconShield,
  IconSend,
  IconHistory,
  IconRotate
} from '../../components/icons';
import { adminService } from '../../services/admin';
import toast from 'react-hot-toast';

const AdminSettings = () => {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [settings, setSettings] = useState({
    // General Settings
    siteName: '',
    siteUrl: '',
    supportEmail: '',
    supportPhone: '',
    address: '',
    
    // Admin Settings
    adminName: '',
    adminEmail: '',
    
    // Security Settings
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    
    // Email Settings
    smtpHost: '',
    smtpPort: '',
    smtpUsername: '',
    smtpPassword: '',
    smtpFromEmail: '',
    smtpFromName: '',
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isDirty, setIsDirty] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);

  // Load settings on mount
  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setLoading(true);
    try {
      const data = await adminService.getSettings();
      setSettings({
        ...data,
        // Clear sensitive fields
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
        smtpPassword: '', // Don't load SMTP password for security
      });
      setIsDirty(false);
      setSuccessMessage('');
      setLastSaved(new Date());
    } catch (error) {
      console.error('Failed to load settings:', error);
      toast.error(error.response?.data?.message || 'Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
    setIsDirty(true);
    
    // Clear error for this field if it exists
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
    // Clear success message on change
    setSuccessMessage('');
  };

  const validateSettings = () => {
    const newErrors = {};

    // General Settings
    if (!settings.siteName?.trim()) {
      newErrors.siteName = 'Site name is required';
    }
    if (!settings.siteUrl?.trim()) {
      newErrors.siteUrl = 'Site URL is required';
    } else if (!/^https?:\/\/.+\..+/.test(settings.siteUrl)) {
      newErrors.siteUrl = 'Invalid URL format';
    }
    if (!settings.supportEmail?.trim()) {
      newErrors.supportEmail = 'Support email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.supportEmail)) {
      newErrors.supportEmail = 'Invalid email format';
    }
    if (!settings.supportPhone?.trim()) {
      newErrors.supportPhone = 'Support phone is required';
    }

    // Admin Settings
    if (!settings.adminName?.trim()) {
      newErrors.adminName = 'Admin name is required';
    }
    if (!settings.adminEmail?.trim()) {
      newErrors.adminEmail = 'Admin email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.adminEmail)) {
      newErrors.adminEmail = 'Invalid email format';
    }

    // Password validation (only if trying to change password)
    if (settings.newPassword || settings.currentPassword || settings.confirmPassword) {
      if (!settings.currentPassword) {
        newErrors.currentPassword = 'Current password is required to change password';
      }
      if (settings.newPassword && settings.newPassword.length < 8) {
        newErrors.newPassword = 'Password must be at least 8 characters';
      }
      if (settings.newPassword !== settings.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    // Email Settings validation (only if SMTP is being configured)
    if (settings.smtpHost || settings.smtpPort || settings.smtpUsername) {
      if (!settings.smtpHost) {
        newErrors.smtpHost = 'SMTP Host is required';
      }
      if (!settings.smtpPort) {
        newErrors.smtpPort = 'SMTP Port is required';
      }
      if (!settings.smtpUsername) {
        newErrors.smtpUsername = 'SMTP Username is required';
      }
      if (!settings.smtpFromEmail) {
        newErrors.smtpFromEmail = 'From Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.smtpFromEmail)) {
        newErrors.smtpFromEmail = 'Invalid email format';
      }
      if (!settings.smtpFromName) {
        newErrors.smtpFromName = 'From Name is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateSettings()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setSaving(true);
    try {
      const result = await adminService.updateSettings(settings);
      
      // Clear sensitive fields after save
      setSettings(prev => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
        smtpPassword: '', // Clear SMTP password for security
      }));
      
      setIsDirty(false);
      setLastSaved(new Date());
      setSuccessMessage(result.message || 'Settings saved successfully!');
      toast.success('Settings saved successfully!');
    } catch (error) {
      console.error('Failed to save settings:', error);
      
      // Handle specific error cases
      const errorMessage = error.response?.data?.message || 'Failed to save settings';
      
      if (error.response?.status === 400) {
        toast.error('Validation error. Please check your input.');
        // Set field-specific errors from response
        if (error.response?.data?.errors) {
          setErrors(error.response.data.errors);
        }
      } else if (error.response?.status === 401) {
        toast.error('Authentication failed. Please login again.');
        // Redirect to login
        window.location.href = '/admin/login';
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleTestSmtp = async () => {
    // Validate SMTP settings before testing
    if (!settings.smtpHost || !settings.smtpPort || !settings.smtpUsername) {
      toast.error('Please fill in SMTP Host, Port, and Username first');
      return;
    }

    setTesting(true);
    try {
      const smtpConfig = {
        host: settings.smtpHost,
        port: settings.smtpPort,
        username: settings.smtpUsername,
        password: settings.smtpPassword,
        fromEmail: settings.smtpFromEmail,
        fromName: settings.smtpFromName,
      };
      
      await adminService.testSmtpConnection(smtpConfig);
      toast.success('✅ SMTP connection successful!');
    } catch (error) {
      console.error('SMTP test failed:', error);
      toast.error(error.response?.data?.message || 'SMTP connection test failed');
    } finally {
      setTesting(false);
    }
  };

  const handleReset = async () => {
    if (!confirm('Are you sure you want to reset all settings to default values?')) {
      return;
    }

    setResetting(true);
    try {
      await adminService.resetSettings();
      await loadSettings();
      toast.success('Settings reset to default values');
    } catch (error) {
      console.error('Failed to reset settings:', error);
      toast.error(error.response?.data?.message || 'Failed to reset settings');
    } finally {
      setResetting(false);
    }
  };

  const formatLastSaved = () => {
    if (!lastSaved) return 'Not saved yet';
    return lastSaved.toLocaleString();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <IconLoader className="w-12 h-12 animate-spin text-primary-400 mx-auto" />
          <p className="text-text-secondary mt-4">Loading settings...</p>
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
            <h1 className="text-2xl font-bold text-text-primary flex items-center gap-2">
              <IconSettings className="w-6 h-6" />
              Settings
            </h1>
            <p className="text-text-secondary text-sm">
              Manage your platform settings and configurations
              {lastSaved && (
                <span className="ml-2 text-xs opacity-60">
                  • Last saved: {formatLastSaved()}
                </span>
              )}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleReset}
              loading={resetting}
              disabled={loading || saving}
              icon={<IconRotate className="w-4 h-4" />}
            >
              Reset Defaults
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={loadSettings}
              disabled={loading || saving}
              icon={<IconRefresh className="w-4 h-4" />}
            >
              Refresh
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleSave}
              loading={saving}
              disabled={!isDirty || loading}
              icon={<IconSave className="w-4 h-4" />}
            >
              Save Changes
            </Button>
          </div>
        </div>

        {/* Success Message */}
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-secondary-400/10 border border-secondary-400/20 text-secondary-400 rounded-lg p-4 flex items-center gap-2"
          >
            <IconCheckCircle className="w-5 h-5" />
            <span>{successMessage}</span>
          </motion.div>
        )}

        {/* Unsaved Changes Warning */}
        {isDirty && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 rounded-lg p-3 text-sm flex items-center gap-2"
          >
            <IconAlertCircle className="w-5 h-5" />
            <span>You have unsaved changes. Click "Save Changes" to apply them.</span>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* General Settings */}
          <div className="glass rounded-xl p-6 border border-glass-border">
            <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
              <IconGlobe className="w-5 h-5 text-primary-400" />
              General Settings
            </h3>

            <div className="space-y-4">
              <Input
                label="Site Name"
                value={settings.siteName || ''}
                onChange={(e) => handleChange('siteName', e.target.value)}
                placeholder="Enter site name"
                error={errors.siteName}
                required
              />

              <Input
                label="Site URL"
                value={settings.siteUrl || ''}
                onChange={(e) => handleChange('siteUrl', e.target.value)}
                placeholder="https://example.com"
                error={errors.siteUrl}
                required
              />

              <Input
                label="Support Email"
                type="email"
                value={settings.supportEmail || ''}
                onChange={(e) => handleChange('supportEmail', e.target.value)}
                placeholder="support@example.com"
                icon={<IconMail className="w-5 h-5" />}
                error={errors.supportEmail}
                required
              />

              <Input
                label="Support Phone"
                value={settings.supportPhone || ''}
                onChange={(e) => handleChange('supportPhone', e.target.value)}
                placeholder="+254 700 000 000"
                icon={<IconPhone className="w-5 h-5" />}
                error={errors.supportPhone}
                required
              />

              <Input
                label="Address"
                value={settings.address || ''}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder="Enter address"
                icon={<IconMapPin className="w-5 h-5" />}
              />
            </div>
          </div>

          {/* Admin Settings */}
          <div className="space-y-6">
            <div className="glass rounded-xl p-6 border border-glass-border">
              <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                <IconUser className="w-5 h-5 text-secondary-400" />
                Admin Profile
              </h3>

              <div className="space-y-4">
                <Input
                  label="Admin Name"
                  value={settings.adminName || ''}
                  onChange={(e) => handleChange('adminName', e.target.value)}
                  placeholder="Enter admin name"
                  error={errors.adminName}
                  required
                />

                <Input
                  label="Admin Email"
                  type="email"
                  value={settings.adminEmail || ''}
                  onChange={(e) => handleChange('adminEmail', e.target.value)}
                  placeholder="admin@example.com"
                  icon={<IconMail className="w-5 h-5" />}
                  error={errors.adminEmail}
                  required
                />
              </div>
            </div>

            {/* Security Settings */}
            <div className="glass rounded-xl p-6 border border-glass-border">
              <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                <IconLock className="w-5 h-5 text-red-400" />
                Change Password
              </h3>

              <div className="space-y-4">
                <Input
                  label="Current Password"
                  type={showPassword ? 'text' : 'password'}
                  value={settings.currentPassword || ''}
                  onChange={(e) => handleChange('currentPassword', e.target.value)}
                  placeholder="Enter current password"
                  icon={<IconLock className="w-5 h-5" />}
                  error={errors.currentPassword}
                  hint="Required to change password"
                />

                <Input
                  label="New Password"
                  type={showPassword ? 'text' : 'password'}
                  value={settings.newPassword || ''}
                  onChange={(e) => handleChange('newPassword', e.target.value)}
                  placeholder="Enter new password (min 8 characters)"
                  icon={<IconLock className="w-5 h-5" />}
                  error={errors.newPassword}
                  hint="Leave blank to keep current password"
                />

                <Input
                  label="Confirm New Password"
                  type={showPassword ? 'text' : 'password'}
                  value={settings.confirmPassword || ''}
                  onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  placeholder="Confirm new password"
                  icon={<IconLock className="w-5 h-5" />}
                  error={errors.confirmPassword}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  {showPassword ? <IconEyeOff className="w-4 h-4" /> : <IconEye className="w-4 h-4" />}
                  {showPassword ? 'Hide' : 'Show'} passwords
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* SMTP Settings */}
        <div className="glass rounded-xl p-6 border border-glass-border">
          <div className="flex flex-wrap items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary flex items-center gap-2">
              <IconMail className="w-5 h-5 text-accent-300" />
              Email Configuration
            </h3>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleTestSmtp}
              loading={testing}
              disabled={testing || saving}
              icon={<IconSend className="w-4 h-4" />}
            >
              Test Connection
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="SMTP Host"
              value={settings.smtpHost || ''}
              onChange={(e) => handleChange('smtpHost', e.target.value)}
              placeholder="smtp.example.com"
              error={errors.smtpHost}
            />

            <Input
              label="SMTP Port"
              value={settings.smtpPort || ''}
              onChange={(e) => handleChange('smtpPort', e.target.value)}
              placeholder="587"
              error={errors.smtpPort}
            />

            <Input
              label="SMTP Username"
              value={settings.smtpUsername || ''}
              onChange={(e) => handleChange('smtpUsername', e.target.value)}
              placeholder="Enter SMTP username"
              error={errors.smtpUsername}
            />

            <Input
              label="SMTP Password"
              type="password"
              value={settings.smtpPassword || ''}
              onChange={(e) => handleChange('smtpPassword', e.target.value)}
              placeholder="Enter SMTP password"
              hint="Leave blank to keep current password"
            />

            <Input
              label="From Email"
              type="email"
              value={settings.smtpFromEmail || ''}
              onChange={(e) => handleChange('smtpFromEmail', e.target.value)}
              placeholder="noreply@example.com"
              error={errors.smtpFromEmail}
            />

            <Input
              label="From Name"
              value={settings.smtpFromName || ''}
              onChange={(e) => handleChange('smtpFromName', e.target.value)}
              placeholder="eTAhelp Kenya"
              error={errors.smtpFromName}
            />
          </div>
        </div>

        {/* Security Notice */}
        <div className="glass rounded-xl p-4 border border-glass-border bg-yellow-400/5">
          <div className="flex items-start gap-3">
            <IconShield className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-text-primary">Security Notice</p>
              <p className="text-sm text-text-secondary">
                Changes to these settings will affect the entire platform. Please ensure all information is correct before saving.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between pt-4 border-t border-glass-border">
          <div className="flex flex-wrap gap-3">
            <Button
              variant="primary"
              onClick={handleSave}
              loading={saving}
              disabled={!isDirty || loading}
              icon={<IconSave className="w-4 h-4" />}
            >
              Save All Settings
            </Button>
            <Button
              variant="secondary"
              onClick={loadSettings}
              disabled={loading}
              icon={<IconRefresh className="w-4 h-4" />}
            >
              Reset to Saved
            </Button>
          </div>
          
          {/* History Button (Optional) */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              // Navigate to settings history or show modal
              toast.info('Settings history feature coming soon');
            }}
            icon={<IconHistory className="w-4 h-4" />}
          >
            View History
          </Button>
        </div>
      </div>
    </>
  );
};

export default AdminSettings;