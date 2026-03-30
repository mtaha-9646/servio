'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, X, Clock, TrendingUp } from 'lucide-react';
import { useRouter } from 'next/navigation';

const recentSearches = ['Plumber near me', 'Hair salon', 'Italian restaurant'];
const trending = ['Auto Repair', 'Dog grooming', 'House cleaning', 'Dentist', 'Tech Support'];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MobileSearchOverlay({ open, onClose }: Props) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
      document.body.style.overflow = 'hidden';
    } else {
      setQuery('');
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  function handleSearch(q: string) {
    if (!q.trim()) return;
    router.push(`/explore?q=${encodeURIComponent(q.trim())}`);
    onClose();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-white flex flex-col">
      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-3 border-b border-gray-100">
        <div className="flex-1 flex items-center gap-3 bg-gray-50 rounded-2xl px-4 h-12">
          <Search size={16} className="text-gray-400 flex-shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
            placeholder="What service do you need?"
            className="flex-1 bg-transparent outline-none text-sm text-gray-800 placeholder-gray-400"
          />
          {query && (
            <button onClick={() => setQuery('')} className="flex-shrink-0">
              <X size={14} className="text-gray-400" />
            </button>
          )}
        </div>
        <button
          onClick={onClose}
          className="text-violet-600 font-semibold text-sm flex-shrink-0"
        >
          Cancel
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-5">
        {!query ? (
          <>
            <section className="mb-7">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                Recent Searches
              </h3>
              <div className="space-y-0.5">
                {recentSearches.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSearch(s)}
                    className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl hover:bg-gray-50 text-left transition-colors"
                  >
                    <Clock size={15} className="text-gray-400 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{s}</span>
                  </button>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                Trending
              </h3>
              <div className="flex flex-wrap gap-2">
                {trending.map((t) => (
                  <button
                    key={t}
                    onClick={() => handleSearch(t)}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-violet-50 text-violet-700 rounded-full text-sm font-semibold active:scale-95 transition-all"
                  >
                    <TrendingUp size={12} />
                    {t}
                  </button>
                ))}
              </div>
            </section>
          </>
        ) : (
          <button
            onClick={() => handleSearch(query)}
            className="w-full flex items-center gap-3 px-3 py-3.5 rounded-2xl hover:bg-gray-50 text-left transition-colors"
          >
            <Search size={15} className="text-violet-500 flex-shrink-0" />
            <span className="text-sm text-gray-700">
              Search for <strong>&ldquo;{query}&rdquo;</strong>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
