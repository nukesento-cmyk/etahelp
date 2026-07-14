// src/pages/Contact/hooks/useContact.js
import { useState } from 'react';
import toast from 'react-hot-toast';

export const useContact = () => {
  const [loading, setLoading] = useState(false);

  const submitContactForm = async (data) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In production, send to backend:
      // const response = await api.post('/api/contact', data);
      
      // Mock success
      console.log('Contact form submitted:', data);
      
      return { success: true };
    } catch (error) {
      console.error('Contact form error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    submitContactForm,
  };
};