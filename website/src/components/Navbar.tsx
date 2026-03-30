'use client';

import Link from 'next/link';
import { Search, User, MapPin } from 'lucide-react';
import { useState, useEffect } from 'react';
import SearchBar from './SearchBar';
import LocationPicker from './LocationPicker';
import MobileSearchOverlay from './MobileSearchOverlay';

export default function Navbar() {
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 110);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <MobileSearchOverlay open={overlayOpen} onClose={() => setOverlayOpen(false)} />

      <header className="sticky top-0 z-40 w-full">
        <nav className="bg-white/80 backdrop-blur-xl border-b border-white/60 shadow-clay-sm">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl shadow-clay-sm flex items-center justify-center">
                <MapPin size={18} className="text-white" />
              </div>
              <span className="text-xl font-extrabold bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent hidden sm:block">
                Servio
              </span>
            </Link>

            {/* Desktop: location + search */}
            <div className="hidden md:flex items-center gap-3 flex-1 max-w-xl">
              <LocationPicker />
              <div className="flex-1">
                <SearchBar />
              </div>
            </div>

            {/* Mobile: scrolled search pill (appears after hero scrolls away) */}
            {scrolled && (
              <button
                onClick={() => setOverlayOpen(true)}
                className="md:hidden flex-1 flex items-center gap-2 bg-gray-100 rounded-full h-10 px-4 min-w-0 transition-all duration-300"
              >
                <Search size={14} className="text-gray-400 flex-shrink-0" />
                <span className="text-sm text-gray-400 truncate">Search services...</span>
              </button>
            )}

            {/* Actions */}
            <div className="flex items-center gap-2 flex-shrink-0 ml-auto md:ml-0">
              {/* Mobile search icon (before scroll) */}
              {!scrolled && (
                <button
                  onClick={() => setOverlayOpen(true)}
                  className="md:hidden w-10 h-10 flex items-center justify-center bg-white rounded-2xl shadow-clay-sm hover:shadow-clay-md transition-all active:scale-95"
                  aria-label="Search"
                >
                  <Search size={18} className="text-gray-600" />
                </button>
              )}

              <Link
                href="/add-listing"
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-gradient-to-br from-violet-500 to-purple-600 text-white text-sm font-semibold rounded-full shadow-clay-btn hover:scale-105 active:scale-95 transition-all"
              >
                + Add Listing
              </Link>

              <button className="w-10 h-10 flex items-center justify-center bg-white rounded-2xl shadow-clay-sm hover:shadow-clay-md transition-all active:scale-95">
                <User size={18} className="text-gray-600" />
              </button>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
