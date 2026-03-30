'use client';

import { useState, use } from 'react';
import { listings, categories } from '@/data/listings';
import ServiceCard from '@/components/ServiceCard';
import CategoryChip from '@/components/CategoryChip';
import FilterSheet from '@/components/FilterSheet';
import SidebarFilters from '@/components/SidebarFilters';
import { Search } from 'lucide-react';

interface Filters {
  category: string;
  minRating: number;
  maxDistance: number;
  priceRange: string[];
}

interface ExplorePageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = use(searchParams);
  const initialCategory = (params.category as string) || '';
  const initialQuery = (params.q as string) || '';

  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [filters, setFilters] = useState<Filters>({
    category: initialCategory,
    minRating: 0,
    maxDistance: 50,
    priceRange: [],
  });

  const filtered = listings.filter((listing) => {
    if (activeCategory && listing.category !== activeCategory) return false;
    if (filters.minRating > 0 && listing.rating < filters.minRating) return false;
    if (filters.priceRange.length > 0 && !filters.priceRange.includes(listing.priceRange))
      return false;
    if (query) {
      const q = query.toLowerCase();
      if (
        !listing.name.toLowerCase().includes(q) &&
        !listing.description.toLowerCase().includes(q) &&
        !listing.tags.some((t) => t.toLowerCase().includes(q))
      ) {
        return false;
      }
    }
    return true;
  });

  function handleFilterChange(newFilters: Filters) {
    setFilters(newFilters);
    setActiveCategory(newFilters.category);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-5 md:py-7">
      {/* Page header */}
      <div className="mb-4 md:mb-6">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-1">
          Explore Services
        </h1>
        <p className="text-gray-500 text-sm">
          {filtered.length} service{filtered.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* Layout: sidebar (desktop) + content */}
      <div className="flex gap-6 items-start">
        {/* Desktop sidebar */}
        <div className="hidden md:block">
          <SidebarFilters
            filters={filters}
            onChange={handleFilterChange}
            resultCount={filtered.length}
          />
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Mobile: search + filter sheet */}
          <div className="flex gap-3 mb-4 md:hidden">
            <div className="flex-1 relative">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services..."
                className="w-full h-12 pl-10 pr-4 bg-white rounded-2xl shadow-clay-sm outline-none text-sm text-gray-800 placeholder-gray-400 focus:shadow-clay-md transition-shadow"
              />
            </div>
            <FilterSheet filters={filters} onChange={handleFilterChange} />
          </div>

          {/* Desktop: search bar */}
          <div className="hidden md:flex gap-3 mb-5">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services..."
                className="w-full h-12 pl-10 pr-4 bg-white rounded-2xl shadow-clay-sm outline-none text-sm text-gray-800 placeholder-gray-400 focus:shadow-clay-md transition-shadow"
              />
            </div>
          </div>

          {/* Category chips */}
          <div className="flex gap-2 md:gap-3 overflow-x-auto pb-3 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap mb-5">
            <button
              onClick={() => {
                setActiveCategory('');
                setFilters((p) => ({ ...p, category: '' }));
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 active:scale-95 shadow-clay-sm ${
                activeCategory === ''
                  ? 'bg-violet-500 text-white shadow-clay-btn scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-50 hover:scale-105'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <CategoryChip
                key={cat.slug}
                slug={cat.slug}
                active={activeCategory === cat.slug}
                onClick={() => {
                  const newCat = activeCategory === cat.slug ? '' : cat.slug;
                  setActiveCategory(newCat);
                  setFilters((p) => ({ ...p, category: newCat }));
                }}
              />
            ))}
          </div>

          {/* Results */}
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">No results found</h3>
              <p className="text-gray-500">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <>
              {/* Mobile: 2-col compact */}
              <div className="grid grid-cols-2 gap-2.5 md:hidden">
                {filtered.map((listing) => (
                  <ServiceCard key={listing.id} listing={listing} compact />
                ))}
              </div>
              {/* Desktop: 2 or 3-col full cards */}
              <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((listing) => (
                  <ServiceCard key={listing.id} listing={listing} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
