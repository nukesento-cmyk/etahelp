import api from "./api";

export const applicationService = {
  create: async (data) => {
    try {
      const response = await api.post("/api/applications", data);
      return response.data;
    } catch (error) {
      console.error('Create application error:', error);
      throw error;
    }
  },

  getByReference: async (reference) => {
    try {
      const response = await api.get(`/api/applications/${reference}`);
      return response.data;
    } catch (error) {
      console.error('Get application by reference error:', error);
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

  // Note: Removed duplicate track method

  getStatus: async (reference) => {
    try {
      const response = await api.get(`/api/applications/${reference}/status`);
      return response.data;
    } catch (error) {
      console.error('Get application status error:', error);
      throw error;
    }
  },

  getTimeline: async (reference) => {
    try {
      const response = await api.get(`/api/applications/${reference}/timeline`);
      return response.data;
    } catch (error) {
      console.error('Get application timeline error:', error);
      throw error;
    }
  },

  getComments: async (postId) => {
    try {
      const response = await api.get(`/api/blog/posts/${postId}/comments`);
      return response.data;
    } catch (error) {
      console.error('Get comments error:', error);
      throw error;
    }
  },

  createComment: async (data) => {
    try {
      const response = await api.post("/api/blog/comments", data);
      return response.data;
    } catch (error) {
      console.error('Create comment error:', error);
      throw error;
    }
  },

  // Admin endpoints
  createPost: async (data) => {
    try {
      const response = await api.post("/api/blog/posts", data);
      return response.data;
    } catch (error) {
      console.error('Create post error:', error);
      throw error;
    }
  },

  updatePost: async (id, data) => {
    try {
      const response = await api.put(`/api/blog/posts/${id}`, data);
      return response.data;
    } catch (error) {
      console.error('Update post error:', error);
      throw error;
    }
  },

  deletePost: async (id) => {
    try {
      const response = await api.delete(`/api/blog/posts/${id}`);
      return response.data;
    } catch (error) {
      console.error('Delete post error:', error);
      throw error;
    }
  },
};