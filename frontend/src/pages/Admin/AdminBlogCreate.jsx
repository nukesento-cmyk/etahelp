// src/pages/Admin/AdminBlogCreate.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import AdminRichTextEditor from './components/AdminRichTextEditor';
import { useAdmin } from './hooks/useAdmin';
import { ArrowLeft, Save, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminBlogCreate = () => {
  const navigate = useNavigate();
  const { createBlogPost, categories } = useAdmin();
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category_id: '',
    author_name: '',
    author_email: '',
    tags: [],
    status: 'draft',
    is_featured: false,
    meta_title: '',
    meta_description: '',
    meta_keywords: '',
  });
  const [loading, setLoading] = useState(false);
  const [tagInput, setTagInput] = useState('');

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Auto-generate slug from title
    if (field === 'title') {
      const slug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      setFormData(prev => ({ ...prev, slug }));
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()],
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag),
    }));
  };

  const handleSubmit = async (status) => {
    setLoading(true);
    try {
      await createBlogPost({ ...formData, status });
      toast.success(`Post ${status === 'published' ? 'published' : 'saved as draft'} successfully!`);
      navigate('/admin/blog');
    } catch (error) {
      toast.error('Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <MetaTags page="admin" noIndex={true} />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/admin/blog')}
              className="p-2 rounded-lg glass hover:bg-white/5 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">Create New Post</h1>
              <p className="text-text-secondary text-sm">Write and publish a new blog post</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleSubmit('draft')}
              loading={loading}
              icon={<Save className="w-4 h-4" />}
            >
              Save Draft
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleSubmit('published')}
              loading={loading}
              icon={<Eye className="w-4 h-4" />}
            >
              Publish
            </Button>
          </div>
        </div>

        {/* Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass rounded-xl p-6 border border-glass-border">
              <Input
                label="Post Title"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="Enter your post title"
                required
              />

              <div className="mt-4">
                <Input
                  label="Slug"
                  value={formData.slug}
                  onChange={(e) => handleChange('slug', e.target.value)}
                  placeholder="post-url-slug"
                  hint="URL-friendly version of the title"
                />
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-text-secondary mb-1.5">
                  Excerpt
                </label>
                <textarea
                  value={formData.excerpt}
                  onChange={(e) => handleChange('excerpt', e.target.value)}
                  placeholder="Brief summary of your post (max 160 characters)"
                  rows={3}
                  className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                  maxLength={160}
                />
                <p className="text-xs text-text-secondary mt-1">
                  {formData.excerpt.length}/160 characters
                </p>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-text-secondary mb-1.5">
                  Content
                </label>
                <AdminRichTextEditor
                  value={formData.content}
                  onChange={(value) => handleChange('content', value)}
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Settings */}
            <div className="glass rounded-xl p-6 border border-glass-border">
              <h3 className="text-sm font-semibold text-text-primary mb-4">Settings</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1.5">
                    Category
                  </label>
                  <select
                    value={formData.category_id}
                    onChange={(e) => handleChange('category_id', parseInt(e.target.value))}
                    className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-2 text-text-primary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1.5">
                    Author Name
                  </label>
                  <Input
                    value={formData.author_name}
                    onChange={(e) => handleChange('author_name', e.target.value)}
                    placeholder="Author name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1.5">
                    Author Email
                  </label>
                  <Input
                    type="email"
                    value={formData.author_email}
                    onChange={(e) => handleChange('author_email', e.target.value)}
                    placeholder="author@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1.5">
                    Tags
                  </label>
                  <div className="flex gap-2">
                    <Input
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      placeholder="Add tag..."
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                    />
                    <Button variant="secondary" size="sm" onClick={handleAddTag}>
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.tags.map((tag) => (
                      <span
                        key={tag}
                        className="glass px-2 py-1 rounded-full text-xs flex items-center gap-1"
                      >
                        #{tag}
                        <button
                          onClick={() => handleRemoveTag(tag)}
                          className="text-text-secondary hover:text-red-400 transition-colors"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm text-text-secondary">
                    <input
                      type="checkbox"
                      checked={formData.is_featured}
                      onChange={(e) => handleChange('is_featured', e.target.checked)}
                      className="rounded border-glass-border bg-glass-background"
                    />
                    Feature this post
                  </label>
                </div>
              </div>
            </div>

            {/* SEO */}
            <div className="glass rounded-xl p-6 border border-glass-border">
              <h3 className="text-sm font-semibold text-text-primary mb-4">SEO Settings</h3>
              
              <div className="space-y-4">
                <Input
                  label="Meta Title"
                  value={formData.meta_title}
                  onChange={(e) => handleChange('meta_title', e.target.value)}
                  placeholder="SEO title (max 60 chars)"
                />

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1.5">
                    Meta Description
                  </label>
                  <textarea
                    value={formData.meta_description}
                    onChange={(e) => handleChange('meta_description', e.target.value)}
                    placeholder="SEO description (max 160 chars)"
                    rows={2}
                    className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-2 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                    maxLength={160}
                  />
                </div>

                <Input
                  label="Meta Keywords"
                  value={formData.meta_keywords}
                  onChange={(e) => handleChange('meta_keywords', e.target.value)}
                  placeholder="keyword1, keyword2, keyword3"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminBlogCreate;