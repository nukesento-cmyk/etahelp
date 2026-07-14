// src/pages/Blog/components/BlogCategories.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Hash, 
  ChevronRight, 
  X, 
  Filter,
  Grid,
  List,
  Search,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { blogService } from '../../../services/blog';
import toast from 'react-hot-toast';

const BlogCategories = ({ 
  categories = [], 
  selectedCategory = '', 
  onSelectCategory,
  className = '',
  showCounts = true,
  showIcons = true,
  layout = 'grid', // 'grid', 'list', 'dropdown'
  maxVisible = 8,
  showAllLink = true
}) => {
  const navigate = useNavigate();
  const [allCategories, setAllCategories] = useState(categories);
  const [loading, setLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState(layout);

  // Fetch categories if not provided
  useEffect(() => {
    if (categories.length === 0) {
      fetchCategories();
    } else {
      setAllCategories(categories);
    }
  }, [categories]);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const data = await blogService.getCategories();
      setAllCategories(data || []);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryClick = (category) => {
    if (onSelectCategory) {
      onSelectCategory(category);
    } else {
      navigate(`/blog?category=${category}`);
    }
  };

  const handleClearFilter = () => {
    if (onSelectCategory) {
      onSelectCategory('');
    } else {
      navigate('/blog');
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'travel': '✈️',
      'tips': '💡',
      'news': '📰',
      'requirements': '📋',
      'culture': '🎭',
      'safari': '🦁',
      'food': '🍽️',
      'accommodation': '🏨',
      'safety': '🛡️',
      'visa': '🛂',
      'general': '📌',
      'updates': '🔄',
    };
    return icons[category.toLowerCase()] || '📁';
  };

  const getCategoryColor = (category) => {
    const colors = {
      'travel': 'bg-blue-400/20 text-blue-400 border-blue-400/20',
      'tips': 'bg-green-400/20 text-green-400 border-green-400/20',
      'news': 'bg-yellow-400/20 text-yellow-400 border-yellow-400/20',
      'requirements': 'bg-red-400/20 text-red-400 border-red-400/20',
      'culture': 'bg-purple-400/20 text-purple-400 border-purple-400/20',
      'safari': 'bg-orange-400/20 text-orange-400 border-orange-400/20',
      'food': 'bg-pink-400/20 text-pink-400 border-pink-400/20',
      'accommodation': 'bg-indigo-400/20 text-indigo-400 border-indigo-400/20',
      'safety': 'bg-cyan-400/20 text-cyan-400 border-cyan-400/20',
      'visa': 'bg-teal-400/20 text-teal-400 border-teal-400/20',
    };
    return colors[category.toLowerCase()] || 'bg-primary-400/20 text-primary-400 border-primary-400/20';
  };

  const filteredCategories = allCategories.filter(cat => 
    cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cat.slug?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const visibleCategories = isExpanded 
    ? filteredCategories 
    : filteredCategories.slice(0, maxVisible);

  const hasMore = filteredCategories.length > maxVisible;

  // Loading state
  if (loading) {
    return (
      <div className={`${className}`}>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-10 w-24 animate-pulse bg-glass-background rounded-full" />
          ))}
        </div>
      </div>
    );
  }

  // Empty state
  if (allCategories.length === 0) {
    return (
      <div className={`${className} text-center py-4`}>
        <p className="text-text-secondary text-sm">No categories available</p>
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Header with controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {selectedCategory && (
            <button
              onClick={handleClearFilter}
              className="flex items-center gap-1 text-xs text-text-secondary hover:text-text-primary transition-colors"
            >
              <X className="w-3 h-3" />
              Clear filter
            </button>
          )}
          <span className="text-xs text-text-secondary">
            {filteredCategories.length} {filteredCategories.length === 1 ? 'category' : 'categories'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="glass rounded-lg px-3 py-1.5 pl-8 text-sm text-text-primary placeholder-text-secondary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none w-32 sm:w-40"
            />
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-secondary" />
          </div>

          {/* View mode toggle */}
          <div className="flex glass rounded-lg border border-glass-border overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 transition-colors ${viewMode === 'grid' ? 'bg-primary-400/20 text-primary-400' : 'text-text-secondary hover:text-text-primary'}`}
              aria-label="Grid view"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 transition-colors ${viewMode === 'list' ? 'bg-primary-400/20 text-primary-400' : 'text-text-secondary hover:text-text-primary'}`}
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Categories display */}
      <AnimatePresence mode="wait">
        {viewMode === 'grid' ? (
          // Grid Layout
          <motion.div
            key="grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-wrap gap-2"
          >
            {/* All Categories option */}
            {showAllLink && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleCategoryClick('')}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
                  transition-all duration-300
                  ${!selectedCategory 
                    ? 'glass border-primary-400/50 text-primary-400 shadow-glow-gold' 
                    : 'glass border-glass-border text-text-secondary hover:text-text-primary hover:border-glass-border/50'
                  }
                `}
              >
                <Hash className="w-4 h-4" />
                All Posts
                {showCounts && (
                  <span className="text-xs opacity-60">
                    ({allCategories.reduce((acc, cat) => acc + (cat.post_count || 0), 0)})
                  </span>
                )}
              </motion.button>
            )}

            {visibleCategories.map((category, index) => {
              const isSelected = selectedCategory === category.slug || selectedCategory === category.id;
              const colorClass = getCategoryColor(category.name);
              
              return (
                <motion.button
                  key={category.id || index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.03 }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCategoryClick(category.slug || category.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
                    transition-all duration-300
                    ${isSelected 
                      ? `glass border-${colorClass.split(' ')[0].replace('bg-', '')} text-${colorClass.split(' ')[1].replace('text-', '')} shadow-glow-gold` 
                      : 'glass border-glass-border text-text-secondary hover:text-text-primary hover:border-glass-border/50'
                    }
                  `}
                >
                  {showIcons && (
                    <span className="text-base">{getCategoryIcon(category.name)}</span>
                  )}
                  <span>{category.name}</span>
                  {showCounts && category.post_count !== undefined && (
                    <span className="text-xs opacity-60">({category.post_count})</span>
                  )}
                  {isSelected && (
                    <X className="w-3 h-3 ml-1" />
                  )}
                </motion.button>
              );
            })}

            {/* Show more/less button */}
            {hasMore && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors"
              >
                {isExpanded ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    Show Less
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    Show {filteredCategories.length - maxVisible} More
                  </>
                )}
              </button>
            )}
          </motion.div>
        ) : (
          // List Layout
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass rounded-xl border border-glass-border overflow-hidden"
          >
            {visibleCategories.map((category, index) => {
              const isSelected = selectedCategory === category.slug || selectedCategory === category.id;
              const colorClass = getCategoryColor(category.name);
              
              return (
                <motion.button
                  key={category.id || index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  onClick={() => handleCategoryClick(category.slug || category.id)}
                  className={`
                    w-full flex items-center justify-between px-4 py-3
                    hover:bg-white/5 transition-colors
                    ${index !== visibleCategories.length - 1 ? 'border-b border-glass-border' : ''}
                    ${isSelected ? 'bg-primary-400/5' : ''}
                  `}
                >
                  <div className="flex items-center gap-3">
                    {showIcons && (
                      <span className="text-xl">{getCategoryIcon(category.name)}</span>
                    )}
                    <div className="text-left">
                      <span className={`text-sm font-medium ${isSelected ? 'text-primary-400' : 'text-text-primary'}`}>
                        {category.name}
                      </span>
                      {category.description && (
                        <p className="text-xs text-text-secondary">{category.description}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {showCounts && category.post_count !== undefined && (
                      <span className="text-xs text-text-secondary">{category.post_count} posts</span>
                    )}
                    {isSelected ? (
                      <X className="w-4 h-4 text-primary-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-text-secondary" />
                    )}
                  </div>
                </motion.button>
              );
            })}

            {/* Show more/less button for list view */}
            {hasMore && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-center gap-1 px-4 py-3 text-sm text-primary-400 hover:text-primary-300 hover:bg-white/5 transition-colors border-t border-glass-border"
              >
                {isExpanded ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    Show Less
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    Show {filteredCategories.length - maxVisible} More
                  </>
                )}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Popular categories badge */}
      {allCategories.length > 0 && (
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <span className="flex items-center gap-1">
            <Filter className="w-3 h-3" />
            Popular:
          </span>
          <div className="flex flex-wrap gap-1">
            {allCategories
              .sort((a, b) => (b.post_count || 0) - (a.post_count || 0))
              .slice(0, 3)
              .map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.slug || cat.id)}
                  className="glass px-2 py-0.5 rounded-full text-xs hover:bg-white/5 transition-colors"
                >
                  {cat.name}
                </button>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogCategories;