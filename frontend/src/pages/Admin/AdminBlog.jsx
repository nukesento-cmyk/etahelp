// src/pages/Admin/AdminBlog.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import AdminTable from './components/AdminTable';
import AdminStatusBadge from './components/AdminStatusBadge';
import { useAdmin } from './hooks/useAdmin';
import { Button } from '../../components/common/Button';
import { Plus, Eye, Edit, Trash2, Check, X, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminBlog = () => {
  const navigate = useNavigate();
  const { blogPosts, loading, fetchBlogPosts, deleteBlogPost } = useAdmin();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const data = await fetchBlogPosts();
    setPosts(data);
  };

  const columns = [
    { key: 'title', label: 'Title', sortable: true },
    { key: 'author_name', label: 'Author' },
    { key: 'category', label: 'Category' },
    { key: 'status', label: 'Status', render: (value) => (
      <span className={`text-xs px-2 py-1 rounded-full ${
        value === 'published' ? 'bg-secondary-400/20 text-secondary-400' :
        value === 'draft' ? 'bg-yellow-400/20 text-yellow-400' :
        'bg-text-secondary/20 text-text-secondary'
      }`}>
        {value}
      </span>
    ) },
    { key: 'view_count', label: 'Views' },
    { key: 'created_at', label: 'Date', sortable: true },
    { key: 'actions', label: 'Actions', render: (_, row) => (
      <div className="flex items-center gap-2">
        <button 
          onClick={() => navigate(`/blog/${row.slug}`)}
          className="p-1 rounded hover:bg-white/5 text-text-secondary hover:text-text-primary transition-colors"
        >
          <Eye className="w-4 h-4" />
        </button>
        <button 
          onClick={() => navigate(`/admin/blog/edit/${row.id}`)}
          className="p-1 rounded hover:bg-white/5 text-text-secondary hover:text-primary-400 transition-colors"
        >
          <Edit className="w-4 h-4" />
        </button>
        <button 
          onClick={() => handleDelete(row)}
          className="p-1 rounded hover:bg-white/5 text-text-secondary hover:text-red-400 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    ) },
  ];

  const handleDelete = async (post) => {
    if (window.confirm(`Are you sure you want to delete "${post.title}"?`)) {
      try {
        await deleteBlogPost(post.id);
        toast.success('Post deleted successfully');
        loadPosts();
      } catch (error) {
        toast.error('Failed to delete post');
      }
    }
  };

  const handleCreate = () => {
    navigate('/admin/blog/new');
  };

  return (
    <>
      <MetaTags page="admin" noIndex={true} />

      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Blog Management</h1>
            <p className="text-text-secondary text-sm">Create and manage blog posts</p>
          </div>
          <Button variant="primary" onClick={handleCreate} icon={<Plus className="w-4 h-4" />}>
            New Post
          </Button>
        </div>

        <div className="glass rounded-xl border border-glass-border overflow-hidden">
          <AdminTable
            columns={columns}
            data={posts}
            loading={loading}
          />
        </div>
      </div>
    </>
  );
};

export default AdminBlog;