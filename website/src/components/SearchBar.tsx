'use client';

import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { categories } from '@/data/listings';

interface SearchBarProps {
  placeholder?: string;
  large?: boolean;
}

export default function SearchBar({ placeholder = 'Search services near you...', large = false }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (categoryFilter) params.set('category', categoryFilter);
    router.push(`/explore?${params.toString()}`);
  }

  const selectedCat = categories.find((c) => c.slug === categoryFilter);

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <div className={`flex items-center bg-white rounded-full shadow-clay-md overflow-hidden ${large ? 'h-14' : 'h-12'}`}>
        {/* Category selector */}
        <div className="relative flex-shrink-0">
          <button
            type="button"
            onClick={() => setShowDropdown(!showDropdown)}
            className={`flex items-center gap-1 px-4 h-full text-sm font-semibold text-gray-600 hover:text-violet-600 border-r border-gray-100 transition-colors whitespace-nowrap ${large ? 'text-base' : ''}`}
          >
            {selectedCat ? (
              <span>{selectedCat.emoji} {selectedCat.label}</span>
            ) : (
              <span>All</span>
            )}
            <ChevronDown size={14} />
          </button>
          {showDropdown && (
            <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-2xl shadow-clay-lg z-50 py-2 max-h-64 overflow-y-auto">
              <button
                type="button"
                onClick={() => { setCategoryFilter(''); setShowDropdown(false); }}
                className="w-full px-4 py-2 text-sm text-left hover:bg-violet-50 font-medium"
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => { setCategoryFilter(cat.slug); setShowDropdown(false); }}
                  className="w-full px-4 py-2 text-sm text-left hover:bg-violet-50 flex items-center gap-2"
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Text input */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className={`flex-1 px-4 outline-none text-gray-800 placeholder-gray-400 bg-transparent ${large ? 'text-base' : 'text-sm'}`}
        />

        {/* Submit button */}
        <button
          type="submit"
          className={`flex-shrink-0 flex items-center justify-center bg-violet-500 hover:bg-violet-600 text-white rounded-full transition-colors active:scale-95 m-1.5 ${large ? 'w-11 h-11' : 'w-9 h-9'}`}
          aria-label="Search"
        >
          <Search size={large ? 18 : 16} />
        </button>
      </div>
    </form>
  );
}
