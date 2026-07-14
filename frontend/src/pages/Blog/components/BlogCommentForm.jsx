// src/pages/Blog/components/BlogCommentForm.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '../../../components/common/Input';
import { Button } from '../../../components/common/Button';
import { blogService } from '../../../services/blog';
import { Send, User, Mail, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const BlogCommentForm = ({ postId, onCommentAdded }) => {
  const [formData, setFormData] = useState({
    authorName: '',
    authorEmail: '',
    content: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.authorName.trim()) {
      newErrors.authorName = 'Name is required';
    }
    if (!formData.authorEmail.trim()) {
      newErrors.authorEmail = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.authorEmail)) {
      newErrors.authorEmail = 'Invalid email format';
    }
    if (!formData.content.trim()) {
      newErrors.content = 'Comment is required';
    } else if (formData.content.length < 10) {
      newErrors.content = 'Comment must be at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const comment = await blogService.createComment({
        post_id: postId,
        author_name: formData.authorName,
        author_email: formData.authorEmail,
        content: formData.content,
      });
      
      onCommentAdded(comment);
      setFormData({
        authorName: '',
        authorEmail: '',
        content: '',
      });
    } catch (error) {
      toast.error('Failed to add comment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-lg p-4 border border-glass-border"
    >
      <h4 className="text-sm font-semibold text-text-primary mb-3">
        Leave a Comment
      </h4>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Name"
            value={formData.authorName}
            onChange={(e) => handleChange('authorName', e.target.value)}
            placeholder="Your name"
            icon={<User className="w-4 h-4" />}
            error={errors.authorName}
            required
          />
          <Input
            label="Email"
            type="email"
            value={formData.authorEmail}
            onChange={(e) => handleChange('authorEmail', e.target.value)}
            placeholder="your@email.com"
            icon={<Mail className="w-4 h-4" />}
            error={errors.authorEmail}
            required
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-text-secondary">
            Comment <span className="text-red-500">*</span>
          </label>
          <textarea
            value={formData.content}
            onChange={(e) => handleChange('content', e.target.value)}
            placeholder="Share your thoughts..."
            rows={4}
            className={`
              w-full bg-glass-background border rounded-lg px-4 py-3
              text-text-primary placeholder-text-secondary
              focus:outline-none focus:ring-2 transition-all duration-300
              ${errors.content ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-glass-border focus:border-primary-400 focus:ring-primary-400/20'}
            `}
          />
          {errors.content && <p className="text-sm text-red-500">{errors.content}</p>}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="sm"
          loading={loading}
          icon={<Send className="w-4 h-4" />}
        >
          Post Comment
        </Button>
      </form>
    </motion.div>
  );
};

export default BlogCommentForm;