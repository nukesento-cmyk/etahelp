// src/pages/Blog/BlogPage.jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import BlogHero from './components/BlogHero';
import BlogCard from './components/BlogCard';
import BlogSidebar from './components/BlogSidebar';
import BlogPagination from './components/BlogPagination';
import BlogSearch from './components/BlogSearch'; // ✅ Correct import
import BlogCategories from './components/BlogCategories';
import { useBlog } from './hooks/useBlog';
import { IconLoader } from '../../components/icons';

const BlogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    tag: searchParams.get('tag') || '',
    search: searchParams.get('search') || '',
    page: parseInt(searchParams.get('page')) || 1,
    limit: 9,
  });

  const { posts, categories, loading, error, totalPages, fetchPosts } = useBlog();

  useEffect(() => {
    fetchPosts(filters);
  }, [filters]);

  useEffect(() => {
    const params = {};
    if (filters.category) params.category = filters.category;
    if (filters.tag) params.tag = filters.tag;
    if (filters.search) params.search = filters.search;
    if (filters.page > 1) params.page = filters.page;
    setSearchParams(params);
  }, [filters, setSearchParams]);

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters, page: 1 });
  };

  const handlePageChange = (page) => {
    setFilters({ ...filters, page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategorySelect = (category) => {
    handleFilterChange({ category: category === filters.category ? '' : category });
  };

  if (loading && posts.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <IconLoader className="w-12 h-12 animate-spin text-primary-400 mx-auto" />
          <p className="text-text-secondary mt-4">Loading posts...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <MetaTags page="blog" />

      <div className="min-h-screen bg-background-primary">
        {/* Hero Section */}
        <BlogHero 
          title="Kenya eTA Travel Blog"
          subtitle="Tips, updates, and everything you need to know about traveling to Kenya"
        />

        <Container className="py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Search Bar */}
              <BlogSearch 
                onSearch={(query) => handleFilterChange({ search: query })}
                initialValue={filters.search}
              />

              {/* Categories */}
              <BlogCategories
                categories={categories}
                selectedCategory={filters.category}
                onSelectCategory={handleCategorySelect}
              />

              {/* Posts Grid */}
              {posts.length > 0 ? (
                <>
                  <motion.div 
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ staggerChildren: 0.1 }}
                  >
                    {posts.map((post, index) => (
                      <motion.div
                        key={post.id || index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <BlogCard post={post} />
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <BlogPagination
                      currentPage={filters.page}
                      totalPages={totalPages}
                      onPageChange={handlePageChange}
                    />
                  )}
                </>
              ) : (
                <div className="glass rounded-xl p-12 text-center border border-glass-border">
                  <div className="text-6xl mb-4">📚</div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    No posts found
                  </h3>
                  <p className="text-text-secondary">
                    Try adjusting your search or filter criteria
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <BlogSidebar 
                categories={categories}
                recentPosts={posts.slice(0, 5)}
                selectedCategory={filters.category}
                onCategorySelect={handleCategorySelect}
              />
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default BlogPage;