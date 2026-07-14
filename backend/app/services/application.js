// src/services/application.js
import api from './api';

export const applicationService = {
  create: async (data) => {
    try {
      // Ensure the URL has the trailing slash
      const response = await api.post('/api/applications/', data);
      return response.data;
    } catch (error) {
      console.error('Application creation error:', error);
      throw error;
    }
  },

  getByReference: async (reference) => {
    try {
      const response = await api.get(`/api/applications/${reference}`);
      return response.data;
    } catch (error) {
      console.error('Get application error:', error);
      throw error;
    }
  },

  track: async (reference) => {
    try {
      const response = await api.get(`/api/applications/${reference}/status`);
      return response.data;
    } catch (error) {
      console.error('Track application error:', error);
      throw error;
    }
  },

  update: async (id, data) => {
    try {
      const response = await api.put(`/api/applications/${id}`, data);
      return response.data;
    } catch (error) {
      console.error('Update application error:', error);
      throw error;
    }
  },
};