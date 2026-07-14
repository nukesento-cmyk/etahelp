// src/pages/Admin/components/AdminFilters.jsx
import React from 'react';
import { Search, Filter } from 'lucide-react';
import { Input } from '../../../components/common/Input';

const AdminFilters = ({ filters, options, onFilterChange, onSearch }) => {
  const handleInputChange = (field, value) => {
    onFilterChange({ [field]: value });
  };

  return (
    <div className="glass rounded-xl p-4 border border-glass-border">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-2 pl-10 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
              onChange={(e) => onSearch && onSearch(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          </div>
        </div>

        {options && Object.entries(options).map(([key, option]) => (
          <div key={key} className="min-w-[150px]">
            <select
              value={filters[key] || ''}
              onChange={(e) => handleInputChange(key, e.target.value)}
              className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-2 text-text-primary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
            >
              {option.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        ))}

        {filters.dateRange && (
          <div className="min-w-[200px]">
            <input
              type="date"
              value={filters.dateRange}
              onChange={(e) => handleInputChange('dateRange', e.target.value)}
              className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-2 text-text-primary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
            />
          </div>
        )}

        <button
          onClick={() => onFilterChange({})}
          className="text-text-secondary hover:text-text-primary transition-colors text-sm"
        >
          Clear All
        </button>
      </div>
    </div>
  );
};

export default AdminFilters;