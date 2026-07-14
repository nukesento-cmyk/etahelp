// src/services/auth.js
import api from './api';

export const authService = {
  login: async (username, password) => {
    try {
      // Log the request data for debugging
      console.log('Login request:', { username, password });
      
      const response = await api.post('/api/admin/auth/login', { 
        username: username.trim(), 
        password: password.trim() 
      });
      
      console.log('Login response:', response.data);
      
      return {
        success: true,
        token: response.data.access_token,
        user: response.data.user,
      };
    } catch (error) {
      console.error('Login error full:', error);
      console.error('Login error response:', error.response?.data);
      console.error('Login error status:', error.response?.status);
      
      return {
        success: false,
        message: error.response?.data?.detail || 'Login failed',
      };
    }
  },

  me: async () => {
    try {
      const response = await api.get('/api/admin/auth/me');
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      console.error('Auth check error:', error);
      return {
        success: false,
        message: error.response?.data?.detail || 'Authentication failed',
      };
    }
  },

  logout: async () => {
    try {
      await api.post('/api/admin/auth/logout');
      return { success: true };
    } catch (error) {
      return { success: false };
    }
  },

  changePassword: async (currentPassword, newPassword) => {
    try {
      await api.post('/api/admin/auth/change-password', {
        current_password: currentPassword,
        new_password: newPassword,
      });
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.detail || 'Failed to change password',
      };
    }
  },
};