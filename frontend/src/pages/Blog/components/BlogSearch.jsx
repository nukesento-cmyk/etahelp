// src/pages/Blog/components/BlogSearch.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { IconSearch, IconX, IconLoader } from '../../../components/icons';

const BlogSearch = ({ onSearch, initialValue = '', loading = false }) => {
  const [query, setQuery] = useState(initialValue);
  const [isFocused, setIsFocused] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);

  // Handle search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query !== initialValue) {
        onSearch(query);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Handle keyboard shortcut
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  const handleClear = () => {
    setQuery('');
    onSearch('');
    inputRef.current?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
    setShowSuggestions(false);
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    onSearch(suggestion);
    setShowSuggestions(false);
  };

  // Mock suggestions (in production, fetch from API)
  const getSuggestions = (input) => {
    const topics = [
      'Kenya eTA application',
      'Travel requirements',
      'Passport validity',
      'Processing time',
      'Payment methods',
      'M-Pesa integration',
      'Visa information',
      'Safari travel',
      'Nairobi airports',
      'Accommodation in Kenya'
    ];
    
    if (!input.trim()) return [];
    return topics.filter(topic => 
      topic.toLowerCase().includes(input.toLowerCase())
    ).slice(0, 5);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setSuggestions(getSuggestions(value));
    setShowSuggestions(value.length > 0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6"
    >
      <form onSubmit={handleSubmit} className="relative">
        <div className={`
          glass rounded-xl border transition-all duration-300
          ${isFocused ? 'border-primary-400/50 shadow-glow-gold' : 'border-glass-border'}
        `}>
          <div className="flex items-center gap-3 px-4">
            {loading ? (
              <IconLoader className="w-5 h-5 text-primary-400 animate-spin" />
            ) : (
              <IconSearch className="w-5 h-5 text-text-secondary" />
            )}
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={handleInputChange}
              onFocus={() => {
                setIsFocused(true);
                if (query.length > 0) {
                  setShowSuggestions(true);
                }
              }}
              onBlur={() => {
                setIsFocused(false);
                setTimeout(() => setShowSuggestions(false), 200);
              }}
              placeholder="Search for articles... (Press '/' to focus)"
              className="flex-1 py-4 bg-transparent text-text-primary placeholder-text-secondary focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="p-1 rounded-full hover:bg-white/5 text-text-secondary hover:text-text-primary transition-colors"
              >
                <IconX className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Keyboard shortcut hint */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-text-secondary pointer-events-none">
          {!query && !isFocused && (
            <kbd className="glass px-2 py-0.5 rounded border border-glass-border text-xs">
              /
            </kbd>
          )}
        </div>

        {/* Suggestions dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute left-0 right-0 top-full mt-2 glass rounded-xl border border-glass-border shadow-xl overflow-hidden z-10"
          >
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full px-4 py-2.5 text-left text-sm text-text-primary hover:bg-white/5 transition-colors flex items-center gap-2"
              >
                <IconSearch className="w-4 h-4 text-text-secondary" />
                <span>{suggestion}</span>
              </button>
            ))}
          </motion.div>
        )}
      </form>

      {query && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-sm text-text-secondary flex items-center gap-2"
        >
          <span>
            Showing results for: "<span className="text-primary-400 font-medium">{query}</span>"
          </span>
          {loading && (
            <IconLoader className="w-4 h-4 animate-spin text-primary-400" />
          )}
        </motion.div>
      )}
    </motion.div>
  );
};

export default BlogSearch;