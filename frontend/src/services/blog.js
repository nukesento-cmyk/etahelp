import api from './api';

export const blogService = {
  getPosts: async (params = {}) => {
    const response = await api.get('/api/blog/posts', { params });
    return response.data;
  },

  getPost: async (slug) => {
    const response = await api.get(`/api/blog/posts/${slug}`);
    return response.data;
  },

  getCategories: async () => {
    const response = await api.get('/api/blog/categories');
    return response.data;
  },

  createComment: async (data) => {
    const response = await api.post('/api/blog/comments', data);
    return response.data;
  },

  // Admin endpoints
  createPost: async (data) => {
    const response = await api.post('/api/blog/posts', data);
    return response.data;
  },

  updatePost: async (id, data) => {
    const response = await api.put(`/api/blog/posts/${id}`, data);
    return response.data;
  },

  deletePost: async (id) => {
    const response = await api.delete(`/api/blog/posts/${id}`);
    return response.data;
  },
};