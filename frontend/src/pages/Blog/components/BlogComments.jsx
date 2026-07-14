// src/pages/Blog/components/BlogComments.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Calendar, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';
import BlogCommentForm from './BlogCommentForm';
import { blogService } from '../../../services/blog';
import toast from 'react-hot-toast';

const BlogComments = ({ postId }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showComments, setShowComments] = useState(true);
  const [totalComments, setTotalComments] = useState(0);

  useEffect(() => {
    loadComments();
  }, [postId]);

  const loadComments = async () => {
    try {
      const data = await blogService.getComments(postId);
      setComments(data);
      setTotalComments(data.length);
    } catch (error) {
      console.error('Failed to load comments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCommentAdded = (newComment) => {
    setComments([newComment, ...comments]);
    setTotalComments(prev => prev + 1);
    toast.success('Comment added successfully!');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="mt-8 pt-6 border-t border-glass-border">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-400"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 pt-6 border-t border-glass-border">
      {/* Comments Header */}
      <button
        onClick={() => setShowComments(!showComments)}
        className="flex items-center justify-between w-full group"
      >
        <div className="flex items-center gap-3">
          <MessageCircle className="w-5 h-5 text-primary-400" />
          <h3 className="text-lg font-semibold text-text-primary">
            Comments ({totalComments})
          </h3>
        </div>
        <div className="text-text-secondary group-hover:text-text-primary transition-colors">
          {showComments ? (
            <ChevronUp className="w-5 h-5" />
          ) : (
            <ChevronDown className="w-5 h-5" />
          )}
        </div>
      </button>

      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6 space-y-6"
          >
            {/* Comment Form */}
            <BlogCommentForm postId={postId} onCommentAdded={handleCommentAdded} />

            {/* Comments List */}
            {comments.length > 0 ? (
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="glass rounded-lg p-4 border border-glass-border">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-400/20 flex items-center justify-center text-primary-400 font-semibold flex-shrink-0">
                        {comment.author_name.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-medium text-text-primary">
                            {comment.author_name}
                          </span>
                          <span className="text-xs text-text-secondary">
                            • {formatDate(comment.created_at)}
                          </span>
                          {comment.is_approved && (
                            <span className="text-xs bg-secondary-400/20 text-secondary-400 px-2 py-0.5 rounded-full">
                              Verified
                            </span>
                          )}
                        </div>
                        <p className="text-text-secondary text-sm leading-relaxed">
                          {comment.content}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-2">💬</div>
                <p className="text-text-secondary">No comments yet. Be the first to share your thoughts!</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BlogComments;