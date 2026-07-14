// src/pages/Blog/hooks/useBlog.js
import { useState, useCallback } from 'react';
import { blogService } from '../../../services/blog';
import toast from 'react-hot-toast';

export const useBlog = () => {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPosts, setTotalPosts] = useState(0);

  const fetchPosts = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const data = await blogService.getPosts(filters);
      setPosts(data.items || []);
      setTotalPages(data.total_pages || 1);
      setTotalPosts(data.total || 0);
      
      // Also fetch categories if not loaded
      if (categories.length === 0) {
        const cats = await blogService.getCategories();
        setCategories(cats || []);
      }
    } catch (error) {
      setError('Failed to load posts');
      toast.error('Failed to load blog posts');
    } finally {
      setLoading(false);
    }
  }, []);

  const getPost = useCallback(async (slug) => {
    try {
      const data = await blogService.getPost(slug);
      return data;
    } catch (error) {
      toast.error('Failed to load post');
      throw error;
    }
  }, []);

  const getRelatedPosts = useCallback(async (postId, categoryId, limit = 3) => {
    try {
      const data = await blogService.getPosts({
        category: categoryId,
        limit,
        exclude: postId,
      });
      return data.items || [];
    } catch (error) {
      console.error('Failed to load related posts:', error);
      return [];
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const data = await blogService.getCategories();
      setCategories(data || []);
    } catch (error) {
      console.error('Failed to load categories:', error);
    }
  }, []);

  return {
    posts,
    categories,
    loading,
    error,
    totalPages,
    totalPosts,
    fetchPosts,
    getPost,
    getRelatedPosts,
    fetchCategories,
  };
};