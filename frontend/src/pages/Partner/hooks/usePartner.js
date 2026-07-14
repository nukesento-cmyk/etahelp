// src/pages/Partner/hooks/usePartner.js
import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';

export const usePartner = () => {
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState(null);
  const [recentApplications, setRecentApplications] = useState([]);
  const [applications, setApplications] = useState([]);
  const [clients, setClients] = useState([]);
  const [commissionData, setCommissionData] = useState(null);

  // Dashboard Data
  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API calls
      setStats({
        totalApplications: 45,
        activeClients: 28,
        commissionEarned: 12450,
        approvalRate: 94,
        commissionData: [
          { month: 'Jan', amount: 1200 },
          { month: 'Feb', amount: 1800 },
          { month: 'Mar', amount: 1500 },
          { month: 'Apr', amount: 2200 },
          { month: 'May', amount: 2800 },
          { month: 'Jun', amount: 2950 },
        ],
      });

      setRecentApplications([
        {
          id: 1,
          order_reference: 'ETA-ABC123',
          first_name: 'John',
          last_name: 'Doe',
          email: 'john@example.com',
          phone: '+254 700 000 000',
          package: 'done_for_you',
          status: 'approved',
          created_at: '2024-01-15T10:00:00Z',
        },
        {
          id: 2,
          order_reference: 'ETA-DEF456',
          first_name: 'Jane',
          last_name: 'Smith',
          email: 'jane@example.com',
          phone: '+254 711 111 111',
          package: 'expedited',
          status: 'processing',
          created_at: '2024-01-14T14:30:00Z',
        },
      ]);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  }, []);

  // Applications
  const fetchApplications = useCallback(async (filters = {}) => {
    setLoading(true);
    try {
      // Mock data
      setApplications([
        {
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
        },
        {
          id: 2,
          order_reference: 'ETA-DEF456',
          first_name: 'Jane',
          last_name: 'Smith',
          email: 'jane@example.com',
          phone: '+254 711 111 111',
          package: 'expedited',
          total_price: 129.00,
          status: 'processing',
          created_at: '2024-01-14T14:30:00Z',
        },
      ]);
    } catch (error) {
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  }, []);

  // Clients
  const fetchClients = useCallback(async (filters = {}) => {
    setLoading(true);
    try {
      // Mock data
      setClients([
        {
          id: 1,
          name: 'Sarah Johnson',
          email: 'sarah@example.com',
          phone: '+254 722 222 222',
          application_count: 5,
          created_at: '2024-01-10T09:00:00Z',
        },
        {
          id: 2,
          name: 'Michael Brown',
          email: 'michael@example.com',
          phone: '+254 733 333 333',
          application_count: 3,
          created_at: '2024-01-08T11:30:00Z',
        },
      ]);
    } catch (error) {
      toast.error('Failed to load clients');
    } finally {
      setLoading(false);
    }
  }, []);

  const addClient = useCallback(async (data) => {
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Client added successfully');
      return { success: true };
    } catch (error) {
      toast.error('Failed to add client');
      throw error;
    }
  }, []);

  // Commission
  const fetchCommissionData = useCallback(async (period = 'monthly') => {
    setLoading(true);
    try {
      // Mock data
      setCommissionData({
        total: 12450,
        pending: 2450,
        paid: 10000,
        chartData: [
          { month: 'Jan', amount: 1200 },
          { month: 'Feb', amount: 1800 },
          { month: 'Mar', amount: 1500 },
          { month: 'Apr', amount: 2200 },
          { month: 'May', amount: 2800 },
          { month: 'Jun', amount: 2950 },
        ],
        history: [
          { description: 'Application ETA-ABC123', amount: 79.00, status: 'paid', date: '2024-01-15' },
          { description: 'Application ETA-DEF456', amount: 129.00, status: 'pending', date: '2024-01-14' },
          { description: 'Application ETA-GHI789', amount: 79.00, status: 'paid', date: '2024-01-13' },
        ],
      });
    } catch (error) {
      toast.error('Failed to load commission data');
    } finally {
      setLoading(false);
    }
  }, []);

  // Create Application
  const createApplication = useCallback(async (data) => {
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Application created successfully');
      return { success: true, id: Math.floor(Math.random() * 1000) };
    } catch (error) {
      toast.error('Failed to create application');
      throw error;
    }
  }, []);

  return {
    loading,
    stats,
    recentApplications,
    applications,
    clients,
    commissionData,
    fetchDashboardData,
    fetchApplications,
    fetchClients,
    addClient,
    fetchCommissionData,
    createApplication,
  };
};