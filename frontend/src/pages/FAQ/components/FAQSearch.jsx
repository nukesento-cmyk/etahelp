// src/pages/FAQ/components/FAQSearch.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';

const FAQSearch = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);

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
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <form onSubmit={handleSubmit} className="relative">
        <div className={`
          glass rounded-xl border transition-all duration-300
          ${isFocused ? 'border-primary-400/50 shadow-glow-gold' : 'border-glass-border'}
        `}>
          <div className="flex items-center gap-3 px-4">
            <Search className="w-5 h-5 text-text-secondary" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Search for answers... (Press '/' to focus)"
              className="flex-1 py-4 bg-transparent text-text-primary placeholder-text-secondary focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={handleClear}
                className="p-1 rounded-full hover:bg-white/5 text-text-secondary hover:text-text-primary transition-colors"
              >
                <X className="w-4 h-4" />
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
      </form>

      {query && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-sm text-text-secondary"
        >
          {query.length > 0 && (
            <span>
              Searching for: "<span className="text-primary-400 font-medium">{query}</span>"
            </span>
          )}
        </motion.div>
      )}
    </motion.div>
  );
};

export default FAQSearch;