// src/pages/Admin/hooks/useAdmin.js
import { useState, useCallback } from 'react';
import { adminService } from '../../../services/admin';
import { blogService } from '../../../services/blog';
import toast from 'react-hot-toast';

export const useAdmin = () => {
  const [loading, setLoading] = useState(false);
  const [applications, setApplications] = useState([]);
  const [partners, setPartners] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [stats, setStats] = useState(null);
  const [activities, setActivities] = useState([]);

  // Dashboard
  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminService.getStats();
      setStats(data);
      // Mock activities
      setActivities([
        { user: 'Admin', action: 'Approved application ETA-ABC123', time: '5 min ago' },
        { user: 'Admin', action: 'Created blog post "Kenya Travel Guide"', time: '1 hour ago' },
        { user: 'System', action: 'New partner registration: Safari Tours', time: '3 hours ago' },
        { user: 'Admin', action: 'Updated SEO settings', time: '5 hours ago' },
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
      const data = await adminService.getApplications(filters);
      setApplications(data.items || []);
      return data;
    } catch (error) {
      toast.error('Failed to load applications');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const updateApplication = useCallback(async (id, data) => {
    try {
      const result = await adminService.updateApplication(id, data);
      return result;
    } catch (error) {
      toast.error('Failed to update application');
      throw error;
    }
  }, []);

  const deleteApplication = useCallback(async (id) => {
    try {
      await adminService.deleteApplication(id);
    } catch (error) {
      toast.error('Failed to delete application');
      throw error;
    }
  }, []);

  // Partners
  const fetchPartners = useCallback(async (filters = {}) => {
    setLoading(true);
    try {
      const data = await adminService.getPartners(filters);
      setPartners(data.items || []);
      return data;
    } catch (error) {
      toast.error('Failed to load partners');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const updatePartner = useCallback(async (id, data) => {
    try {
      const result = await adminService.updatePartner(id, data);
      return result;
    } catch (error) {
      toast.error('Failed to update partner');
      throw error;
    }
  }, []);

  const deletePartner = useCallback(async (id) => {
    try {
      await adminService.deletePartner(id);
    } catch (error) {
      toast.error('Failed to delete partner');
      throw error;
    }
  }, []);

  // Blog
  const fetchBlogPosts = useCallback(async (filters = {}) => {
    setLoading(true);
    try {
      const data = await blogService.getPosts(filters);
      setBlogPosts(data.items || []);
      return data.items || [];
    } catch (error) {
      toast.error('Failed to load blog posts');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const data = await blogService.getCategories();
      setCategories(data || []);
      return data;
    } catch (error) {
      toast.error('Failed to load categories');
      return [];
    }
  }, []);

  const createBlogPost = useCallback(async (data) => {
    try {
      const result = await blogService.createPost(data);
      return result;
    } catch (error) {
      toast.error('Failed to create post');
      throw error;
    }
  }, []);

  const updateBlogPost = useCallback(async (id, data) => {
    try {
      const result = await blogService.updatePost(id, data);
      return result;
    } catch (error) {
      toast.error('Failed to update post');
      throw error;
    }
  }, []);

  const deleteBlogPost = useCallback(async (id) => {
    try {
      await blogService.deletePost(id);
    } catch (error) {
      toast.error('Failed to delete post');
      throw error;
    }
  }, []);

  // SEO
  const updateSEO = useCallback(async (data) => {
    try {
      const result = await adminService.updateSEO(data);
      toast.success('SEO settings updated successfully');
      return result;
    } catch (error) {
      toast.error('Failed to update SEO settings');
      throw error;
    }
  }, []);

  const getSEO = useCallback(async () => {
    try {
      const data = await adminService.getSEO();
      return data;
    } catch (error) {
      toast.error('Failed to load SEO settings');
      return null;
    }
  }, []);

  return {
    loading,
    applications,
    partners,
    blogPosts,
    categories,
    stats,
    activities,
    fetchDashboardData,
    fetchApplications,
    updateApplication,
    deleteApplication,
    fetchPartners,
    updatePartner,
    deletePartner,
    fetchBlogPosts,
    fetchCategories,
    createBlogPost,
    updateBlogPost,
    deleteBlogPost,
    updateSEO,
    getSEO,
  };
};