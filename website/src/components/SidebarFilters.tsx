'use client';

import { categories } from '@/data/listings';

interface Filters {
  category: string;
  minRating: number;
  maxDistance: number;
  priceRange: string[];
}

interface Props {
  filters: Filters;
  onChange: (filters: Filters) => void;
  resultCount: number;
}

const priceOptions = ['$', '$$', '$$$', '$$$$'];
const ratingOptions = [
  { label: '4.5+', value: 4.5 },
  { label: '4.0+', value: 4.0 },
  { label: '3.5+', value: 3.5 },
];

export default function SidebarFilters({ filters, onChange, resultCount }: Props) {
  function togglePrice(p: string) {
    const updated = filters.priceRange.includes(p)
      ? filters.priceRange.filter((x) => x !== p)
      : [...filters.priceRange, p];
    onChange({ ...filters, priceRange: updated });
  }

  function reset() {
    onChange({ category: '', minRating: 0, maxDistance: 50, priceRange: [] });
  }

  return (
    <aside className="w-52 flex-shrink-0">
      <div className="bg-white rounded-3xl shadow-clay-md p-5 sticky top-24">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-gray-900">Filters</h2>
          <button
            onClick={reset}
            className="text-xs text-violet-600 font-semibold hover:text-violet-700 transition-colors"
          >
            Reset all
          </button>
        </div>

        {/* Category */}
        <section className="mb-5">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
            Category
          </h3>
          <div className="space-y-0.5">
            <button
              onClick={() => onChange({ ...filters, category: '' })}
              className={`w-full px-3 py-2 rounded-xl text-sm font-medium text-left transition-all ${
                filters.category === ''
                  ? 'bg-violet-500 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => onChange({ ...filters, category: cat.slug })}
                className={`w-full px-3 py-2 rounded-xl text-sm font-medium text-left flex items-center gap-2 transition-all ${
                  filters.category === cat.slug
                    ? 'bg-violet-500 text-white'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span>{cat.emoji}</span>
                <span className="truncate">{cat.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Min Rating */}
        <section className="mb-5">
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
            Min Rating
          </h3>
          <div className="flex gap-1.5">
            {ratingOptions.map(({ label, value }) => (
              <button
                key={value}
                onClick={() =>
                  onChange({ ...filters, minRating: filters.minRating === value ? 0 : value })
                }
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  filters.minRating === value
                    ? 'bg-amber-400 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </section>

        {/* Price Range */}
        <section>
          <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
            Price Range
          </h3>
          <div className="flex gap-1.5">
            {priceOptions.map((p) => (
              <button
                key={p}
                onClick={() => togglePrice(p)}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  filters.priceRange.includes(p)
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </section>

        <div className="mt-5 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-400 text-center">
            {resultCount} result{resultCount !== 1 ? 's' : ''} found
          </p>
        </div>
      </div>
    </aside>
  );
}
