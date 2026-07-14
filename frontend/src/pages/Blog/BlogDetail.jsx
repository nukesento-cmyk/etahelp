// src/pages/Blog/BlogDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import BlogComments from './components/BlogComments';
import BlogSidebar from './components/BlogSidebar';
import { useBlog } from './hooks/useBlog';
import {
  IconArrowLeft,
  IconCalendar,
  IconUser,
  IconClock,
  IconEye,
  IconFacebook,
  IconTwitter,
  IconLinkedin,
  IconCopy,
  IconTag,
  IconShare,
  IconLoader
} from '../../components/icons';
import toast from 'react-hot-toast';

const BlogDetail = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categories, getPost, getRelatedPosts } = useBlog();

  useEffect(() => {
    const loadPost = async () => {
      setLoading(true);
      try {
        const data = await getPost(slug);
        setPost(data);
        
        const related = await getRelatedPosts(data.id, data.category_id);
        setRelatedPosts(related);
      } catch (error) {
        console.error('Failed to load post:', error);
      } finally {
        setLoading(false);
      }
    };
    loadPost();
  }, [slug]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getReadingTime = (content) => {
    const words = content?.replace(/<[^>]*>/g, '').split(/\s+/).length || 0;
    const minutes = Math.ceil(words / 200);
    return minutes;
  };

  const handleShare = (platform) => {
    const url = window.location.href;
    const title = post?.title || '';

    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      copy: null,
    };

    if (platform === 'copy') {
      navigator.clipboard.writeText(url);
      toast.success('Link copied to clipboard!');
      return;
    }

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <IconLoader className="w-12 h-12 animate-spin text-primary-400 mx-auto" />
          <p className="text-text-secondary mt-4">Loading post...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">Post Not Found</h2>
          <p className="text-text-secondary mb-4">The blog post you're looking for doesn't exist.</p>
          <Link to="/blog">
            <Button variant="primary">
              <IconArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <MetaTags 
        page="blog"
        customTitle={post.meta_title || post.title}
        customDescription={post.meta_description || post.excerpt}
        customImage={post.featured_image}
        customUrl={`/blog/${post.slug}`}
      />

      <div className="min-h-screen bg-background-primary">
        <Container className="py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <article className="lg:col-span-3">
              {/* Back Button */}
              <Link to="/blog" className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-6">
                <IconArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>

              {/* Featured Image */}
              {post.featured_image && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass rounded-xl overflow-hidden mb-8 border border-glass-border"
                >
                  <img
                    src={post.featured_image}
                    alt={post.title}
                    className="w-full h-64 md:h-96 object-cover"
                  />
                </motion.div>
              )}

              {/* Post Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="space-y-4 mb-8"
              >
                {/* Category Badge */}
                {post.category && (
                  <Link 
                    to={`/blog?category=${post.category.slug}`}
                    className="inline-block glass px-3 py-1 rounded-full text-xs font-medium text-primary-400 border border-primary-400/20 hover:bg-primary-400/10 transition-colors"
                  >
                    {post.category.name}
                  </Link>
                )}

                <h1 className="text-3xl md:text-4xl font-bold text-text-primary">
                  {post.title}
                </h1>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
                  <div className="flex items-center gap-1">
                    <IconUser className="w-4 h-4" />
                    <span>{post.author_name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <IconCalendar className="w-4 h-4" />
                    <span>{formatDate(post.published_at || post.created_at)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <IconClock className="w-4 h-4" />
                    <span>{getReadingTime(post.content)} min read</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <IconEye className="w-4 h-4" />
                    <span>{post.view_count || 0} views</span>
                  </div>
                </div>

                {/* Excerpt */}
                {post.excerpt && (
                  <p className="text-lg text-text-secondary leading-relaxed border-l-4 border-primary-400/30 pl-4 py-2">
                    {post.excerpt}
                  </p>
                )}

                {/* Share Buttons */}
                <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-glass-border">
                  <span className="text-sm text-text-secondary">Share:</span>
                  <button
                    onClick={() => handleShare('facebook')}
                    className="p-2 rounded-lg glass hover:bg-white/10 transition-colors"
                    aria-label="Share on Facebook"
                  >
                    <IconFacebook className="w-4 h-4 text-[#1877f2]" />
                  </button>
                  <button
                    onClick={() => handleShare('twitter')}
                    className="p-2 rounded-lg glass hover:bg-white/10 transition-colors"
                    aria-label="Share on Twitter"
                  >
                    <IconTwitter className="w-4 h-4 text-[#1da1f2]" />
                  </button>
                  <button
                    onClick={() => handleShare('linkedin')}
                    className="p-2 rounded-lg glass hover:bg-white/10 transition-colors"
                    aria-label="Share on LinkedIn"
                  >
                    <IconLinkedin className="w-4 h-4 text-[#0a66c2]" />
                  </button>
                  <button
                    onClick={() => handleShare('copy')}
                    className="p-2 rounded-lg glass hover:bg-white/10 transition-colors"
                    aria-label="Copy link"
                  >
                    <IconCopy className="w-4 h-4 text-text-secondary" />
                  </button>
                </div>
              </motion.div>

              {/* Post Content */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="prose prose-invert prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="mt-8 pt-6 border-t border-glass-border">
                  <div className="flex flex-wrap items-center gap-2">
                    <IconTag className="w-4 h-4 text-text-secondary" />
                    <span className="text-sm text-text-secondary">Tags:</span>
                    {post.tags.map((tag, index) => (
                      <Link
                        key={index}
                        to={`/blog?tag=${tag}`}
                        className="glass px-3 py-1 rounded-full text-xs text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Comments Section */}
              <BlogComments postId={post.id} />

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div className="mt-12 pt-8 border-t border-glass-border">
                  <h3 className="text-xl font-semibold text-text-primary mb-6">
                    Related Posts
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {relatedPosts.slice(0, 2).map((related) => (
                      <Link key={related.id} to={`/blog/${related.slug}`}>
                        <div className="glass rounded-lg p-4 border border-glass-border hover:scale-[1.02] transition-all duration-300 hover:border-primary-400/30">
                          {related.featured_image && (
                            <img
                              src={related.featured_image}
                              alt={related.title}
                              className="w-full h-40 object-cover rounded-lg mb-3"
                            />
                          )}
                          <h4 className="font-medium text-text-primary hover:text-primary-400 transition-colors">
                            {related.title}
                          </h4>
                          <p className="text-sm text-text-secondary mt-1 line-clamp-2">
                            {related.excerpt}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </article>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <BlogSidebar 
                categories={categories}
                recentPosts={[]}
                selectedCategory=""
                onCategorySelect={() => {}}
                showSearch={false}
                showNewsletter={true}
              />
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default BlogDetail;