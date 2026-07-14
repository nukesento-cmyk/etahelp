// src/pages/Blog/components/BlogSidebar.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../../../components/common/Button';
import { Input } from '../../../components/common/Input';
import {
  IconSearch,
  IconArrowRight,
  IconMail,
  IconCalendar,
  IconUser,
  IconFacebook,
  IconTwitter,
  IconInstagram,
  IconYoutube
} from '../../../components/icons';
import toast from 'react-hot-toast';

const BlogSidebar = ({ 
  categories, 
  recentPosts, 
  selectedCategory, 
  onCategorySelect,
  showSearch = true,
  showNewsletter = true
}) => {
  const [email, setEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email');
      return;
    }
    setSubscribing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success('Subscribed successfully!');
    setEmail('');
    setSubscribing(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      {/* Search */}
      {showSearch && (
        <div className="glass rounded-xl p-5 border border-glass-border">
          <h3 className="text-sm font-semibold text-text-primary mb-3">Search</h3>
          <div className="relative">
            <input
              type="text"
              placeholder="Search posts..."
              className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-2.5 pr-10 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
            />
            <IconSearch className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          </div>
        </div>
      )}

      {/* Categories */}
      {categories && categories.length > 0 && (
        <div className="glass rounded-xl p-5 border border-glass-border">
          <h3 className="text-sm font-semibold text-text-primary mb-3">Categories</h3>
          <div className="space-y-1">
            <Link
              to="/blog"
              className={`flex items-center justify-between p-2 rounded-lg transition-colors ${
                !selectedCategory ? 'bg-primary-400/10 text-primary-400' : 'hover:bg-white/5 text-text-secondary'
              }`}
              onClick={() => onCategorySelect('')}
            >
              <span>All Posts</span>
              <span className="text-xs">{categories.reduce((sum, cat) => sum + (cat.post_count || 0), 0)}</span>
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/blog?category=${category.slug}`}
                className={`flex items-center justify-between p-2 rounded-lg transition-colors ${
                  selectedCategory === category.slug ? 'bg-primary-400/10 text-primary-400' : 'hover:bg-white/5 text-text-secondary'
                }`}
                onClick={() => onCategorySelect(category.slug)}
              >
                <span>{category.name}</span>
                <span className="text-xs">{category.post_count || 0}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Recent Posts */}
      {recentPosts && recentPosts.length > 0 && (
        <div className="glass rounded-xl p-5 border border-glass-border">
          <h3 className="text-sm font-semibold text-text-primary mb-3">Recent Posts</h3>
          <div className="space-y-3">
            {recentPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="block group"
              >
                <div className="flex gap-3">
                  {post.featured_image && (
                    <img
                      src={post.featured_image}
                      alt={post.title}
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-text-primary group-hover:text-primary-400 transition-colors line-clamp-2">
                      {post.title}
                    </h4>
                    <div className="flex items-center gap-2 mt-1 text-xs text-text-secondary">
                      <IconCalendar className="w-3 h-3" />
                      <span>{formatDate(post.published_at || post.created_at)}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Newsletter */}
      {showNewsletter && (
        <div className="glass rounded-xl p-5 border border-primary-400/20 bg-primary-400/5">
          <h3 className="text-sm font-semibold text-text-primary mb-1">
            Subscribe to Newsletter
          </h3>
          <p className="text-xs text-text-secondary mb-3">
            Get the latest travel tips and updates
          </p>
          <form onSubmit={handleSubscribe} className="space-y-2">
            <Input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<IconMail className="w-4 h-4" />}
              className="text-sm"
            />
            <Button
              type="submit"
              variant="primary"
              size="sm"
              fullWidth
              loading={subscribing}
              icon={<IconArrowRight className="w-4 h-4" />}
            >
              Subscribe
            </Button>
          </form>
        </div>
      )}

      {/* Follow Us */}
      <div className="glass rounded-xl p-5 border border-glass-border">
        <h3 className="text-sm font-semibold text-text-primary mb-3">Follow Us</h3>
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="flex-1 glass p-2 rounded-lg text-center hover:bg-white/5 transition-colors group"
            aria-label="Facebook"
          >
            <IconFacebook className="w-5 h-5 mx-auto text-[#1877f2] group-hover:scale-110 transition-transform" />
          </a>
          <a
            href="#"
            className="flex-1 glass p-2 rounded-lg text-center hover:bg-white/5 transition-colors group"
            aria-label="Twitter"
          >
            <IconTwitter className="w-5 h-5 mx-auto text-[#1da1f2] group-hover:scale-110 transition-transform" />
          </a>
          <a
            href="#"
            className="flex-1 glass p-2 rounded-lg text-center hover:bg-white/5 transition-colors group"
            aria-label="Instagram"
          >
            <IconInstagram className="w-5 h-5 mx-auto text-[#e4405f] group-hover:scale-110 transition-transform" />
          </a>
          <a
            href="#"
            className="flex-1 glass p-2 rounded-lg text-center hover:bg-white/5 transition-colors group"
            aria-label="YouTube"
          >
            <IconYoutube className="w-5 h-5 mx-auto text-[#ff0000] group-hover:scale-110 transition-transform" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default BlogSidebar;