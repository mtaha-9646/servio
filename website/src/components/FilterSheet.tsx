'use client';

import { useState } from 'react';
import { X, SlidersHorizontal } from 'lucide-react';
import { categories } from '@/data/listings';

interface Filters {
  category: string;
  minRating: number;
  maxDistance: number;
  priceRange: string[];
}

interface FilterSheetProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

const priceOptions = ['$', '$$', '$$$', '$$$$'];
const ratingOptions = [4.5, 4.0, 3.5, 3.0];

export default function FilterSheet({ filters, onChange }: FilterSheetProps) {
  const [open, setOpen] = useState(false);
  const [local, setLocal] = useState(filters);

  function apply() {
    onChange(local);
    setOpen(false);
  }

  function reset() {
    const fresh: Filters = { category: '', minRating: 0, maxDistance: 50, priceRange: [] };
    setLocal(fresh);
    onChange(fresh);
    setOpen(false);
  }

  function togglePrice(p: string) {
    setLocal((prev) => ({
      ...prev,
      priceRange: prev.priceRange.includes(p)
        ? prev.priceRange.filter((x) => x !== p)
        : [...prev.priceRange, p],
    }));
  }

  const activeCount = [
    filters.category,
    filters.minRating > 0 ? '1' : '',
    filters.priceRange.length > 0 ? '1' : '',
  ].filter(Boolean).length;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-2xl shadow-clay-sm hover:shadow-clay-md text-sm font-semibold text-gray-700 transition-all active:scale-95 relative"
      >
        <SlidersHorizontal size={16} />
        <span>Filters</span>
        {activeCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-violet-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
            {activeCount}
          </span>
        )}
      </button>

      {/* Overlay */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative w-full md:max-w-md bg-white rounded-t-3xl md:rounded-3xl shadow-clay-lg p-6 pb-safe z-10 max-h-[85vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Filters</h2>
              <button
                onClick={() => setOpen(false)}
                className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-2xl hover:bg-gray-200 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Category */}
            <section className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Category</h3>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setLocal((p) => ({ ...p, category: '' }))}
                  className={`px-3 py-2 rounded-2xl text-sm font-medium transition-all ${local.category === '' ? 'bg-violet-500 text-white shadow-clay-sm' : 'bg-gray-100 text-gray-600'}`}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    onClick={() => setLocal((p) => ({ ...p, category: cat.slug }))}
                    className={`px-3 py-2 rounded-2xl text-sm font-medium transition-all flex items-center gap-1.5 ${local.category === cat.slug ? 'bg-violet-500 text-white shadow-clay-sm' : 'bg-gray-100 text-gray-600'}`}
                  >
                    <span>{cat.emoji}</span>
                    <span>{cat.label}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Min Rating */}
            <section className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Minimum Rating</h3>
              <div className="flex gap-2">
                {ratingOptions.map((r) => (
                  <button
                    key={r}
                    onClick={() => setLocal((p) => ({ ...p, minRating: p.minRating === r ? 0 : r }))}
                    className={`flex-1 py-2 rounded-2xl text-sm font-semibold transition-all ${local.minRating === r ? 'bg-amber-400 text-white shadow-clay-sm' : 'bg-gray-100 text-gray-600'}`}
                  >
                    {r}+ ★
                  </button>
                ))}
              </div>
            </section>

            {/* Price Range */}
            <section className="mb-8">
              <h3 className="font-semibold text-gray-800 mb-3">Price Range</h3>
              <div className="flex gap-2">
                {priceOptions.map((p) => (
                  <button
                    key={p}
                    onClick={() => togglePrice(p)}
                    className={`flex-1 py-2 rounded-2xl text-sm font-bold transition-all ${local.priceRange.includes(p) ? 'bg-emerald-500 text-white shadow-clay-sm' : 'bg-gray-100 text-gray-600'}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </section>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={reset}
                className="flex-1 py-3 rounded-2xl border-2 border-gray-200 text-gray-600 font-semibold text-sm hover:border-gray-300 transition-colors"
              >
                Reset
              </button>
              <button
                onClick={apply}
                className="flex-1 py-3 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 text-white font-semibold text-sm shadow-clay-btn hover:scale-105 active:scale-95 transition-all"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
