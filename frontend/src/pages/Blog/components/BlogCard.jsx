// src/pages/Blog/components/BlogCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  IconCalendar,
  IconUser,
  IconClock,
  IconEye,
  IconArrowRight
} from '../../../components/icons';

const BlogCard = ({ post }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getReadingTime = (content) => {
    const words = content?.replace(/<[^>]*>/g, '').split(/\s+/).length || 0;
    return Math.ceil(words / 200);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass rounded-xl overflow-hidden border border-glass-border hover:border-primary-400/30 transition-all duration-300 group"
    >
      {/* Featured Image */}
      {post.featured_image && (
        <div className="relative overflow-hidden aspect-video">
          <img
            src={post.featured_image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {post.category && (
            <Link
              to={`/blog?category=${post.category.slug}`}
              className="absolute top-3 left-3 glass px-3 py-1 rounded-full text-xs font-medium text-primary-400 border border-primary-400/20 hover:bg-primary-400/10 transition-colors"
            >
              {post.category.name}
            </Link>
          )}
        </div>
      )}

      <div className="p-5 space-y-3">
        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-text-secondary">
          <div className="flex items-center gap-1">
            <IconUser className="w-3 h-3" />
            <span>{post.author_name}</span>
          </div>
          <div className="flex items-center gap-1">
            <IconCalendar className="w-3 h-3" />
            <span>{formatDate(post.published_at || post.created_at)}</span>
          </div>
          <div className="flex items-center gap-1">
            <IconClock className="w-3 h-3" />
            <span>{getReadingTime(post.content)} min</span>
          </div>
          <div className="flex items-center gap-1 ml-auto">
            <IconEye className="w-3 h-3" />
            <span>{post.view_count || 0}</span>
          </div>
        </div>

        {/* Title */}
        <Link to={`/blog/${post.slug}`}>
          <h3 className="text-lg font-semibold text-text-primary hover:text-primary-400 transition-colors line-clamp-2 group-hover:text-primary-400">
            {post.title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p className="text-sm text-text-secondary line-clamp-2">
          {post.excerpt}
        </p>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {post.tags.slice(0, 3).map((tag, index) => (
              <Link
                key={index}
                to={`/blog?tag=${tag}`}
                className="text-xs text-text-secondary hover:text-primary-400 transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}

        {/* Read More */}
        <Link
          to={`/blog/${post.slug}`}
          className="inline-flex items-center gap-2 text-sm text-primary-400 hover:text-primary-300 transition-colors group"
        >
          Read More
          <IconArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
};

export default BlogCard;