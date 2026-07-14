// src/services/admin.js
import api from './api';

export const adminService = {
  // Dashboard
  getStats: async () => {
    const response = await api.get('/api/admin/stats');
    return response.data;
  },

  // Applications
  getApplications: async (params) => {
    const response = await api.get('/api/admin/applications', { params });
    return response.data;
  },

  getApplication: async (id) => {
    const response = await api.get(`/api/admin/applications/${id}`);
    return response.data;
  },

  updateApplication: async (id, data) => {
    const response = await api.put(`/api/admin/applications/${id}`, data);
    return response.data;
  },

  deleteApplication: async (id) => {
    const response = await api.delete(`/api/admin/applications/${id}`);
    return response.data;
  },

  // Partners
  getPartners: async (params) => {
    const response = await api.get('/api/admin/partners', { params });
    return response.data;
  },

  updatePartner: async (id, data) => {
    const response = await api.put(`/api/admin/partners/${id}`, data);
    return response.data;
  },

  deletePartner: async (id) => {
    const response = await api.delete(`/api/admin/partners/${id}`);
    return response.data;
  },

  // SEO
  updateSEO: async (data) => {
    const response = await api.put('/api/admin/seo', data);
    return response.data;
  },

  getSEO: async () => {
    const response = await api.get('/api/admin/seo');
    return response.data;
  },

  // ============= ADDED: Settings Methods =============
  
  /**
   * Get all settings
   */
  getSettings: async () => {
    const response = await api.get('/api/admin/settings');
    return response.data;
  },

  /**
   * Update settings
   */
  updateSettings: async (settings) => {
    // Remove sensitive fields if they're empty or not being changed
    const payload = { ...settings };
    
    // Don't send empty password fields
    if (!payload.currentPassword) delete payload.currentPassword;
    if (!payload.newPassword) delete payload.newPassword;
    if (!payload.confirmPassword) delete payload.confirmPassword;
    if (!payload.smtpPassword) delete payload.smtpPassword;
    
    const response = await api.put('/api/admin/settings', payload);
    return response.data;
  },

  /**
   * Test SMTP connection
   */
  testSmtpConnection: async (smtpConfig) => {
    const response = await api.post('/api/admin/settings/test-smtp', smtpConfig);
    return response.data;
  },

  /**
   * Reset settings to default
   */
  resetSettings: async () => {
    const response = await api.post('/api/admin/settings/reset');
    return response.data;
  },

  /**
   * Get settings history/audit log
   */
  getSettingsHistory: async (params) => {
    const response = await api.get('/api/admin/settings/history', { params });
    return response.data;
  },
};