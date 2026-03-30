'use client';

import { useState } from 'react';
import SearchBar from './SearchBar';
import Link from 'next/link';
import { MapPin, Search } from 'lucide-react';
import { categories } from '@/data/listings';
import MobileSearchOverlay from './MobileSearchOverlay';

const catBg: Record<string, string> = {
  plumbers: 'bg-blue-100 text-blue-700',
  electricians: 'bg-yellow-100 text-yellow-700',
  restaurants: 'bg-red-100 text-red-700',
  doctors: 'bg-green-100 text-green-700',
  'auto-repair': 'bg-gray-100 text-gray-700',
  'hair-beauty': 'bg-pink-100 text-pink-700',
  'home-cleaning': 'bg-sky-100 text-sky-700',
  'tech-support': 'bg-violet-100 text-violet-700',
  landscaping: 'bg-emerald-100 text-emerald-700',
  'pet-services': 'bg-orange-100 text-orange-700',
};

export default function HeroSection() {
  const [overlayOpen, setOverlayOpen] = useState(false);

  return (
    <>
      <MobileSearchOverlay open={overlayOpen} onClose={() => setOverlayOpen(false)} />

      {/* ── MOBILE HERO ── compact, no headline */}
      <section className="md:hidden bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 px-3 pt-3 pb-3">
        {/* Tap-to-search pill */}
        <button
          onClick={() => setOverlayOpen(true)}
          className="w-full flex items-center gap-3 bg-white rounded-full shadow-clay-md h-12 px-4 mb-3"
          aria-label="Open search"
        >
          <Search size={16} className="text-violet-500 flex-shrink-0" />
          <span className="text-sm text-gray-400 flex-1 text-left">
            What service do you need?
          </span>
          <div className="flex items-center gap-1 bg-violet-50 rounded-full px-2.5 py-1 flex-shrink-0">
            <MapPin size={11} className="text-violet-500" />
            <span className="text-xs font-semibold text-violet-600">London</span>
          </div>
        </button>

        {/* Horizontal category chips */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-3 px-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap flex-shrink-0 transition-all active:scale-95 shadow-clay-sm ${
                catBg[cat.slug] ?? 'bg-gray-100 text-gray-700'
              }`}
            >
              <span className="text-sm">{cat.emoji}</span>
              <span>{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── DESKTOP HERO ── full landing section */}
      <section className="hidden md:block relative overflow-hidden bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50 pt-12 pb-14 px-4">
        {/* Background blobs */}
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-violet-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-pink-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl mx-auto text-center">
          {/* Live badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-clay-sm mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm font-semibold text-gray-600">500+ Services Near You</span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Find the{' '}
            <span className="bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">
              Best Services
            </span>
            <br />
            in Your City
          </h1>
          <p className="text-gray-500 text-lg mb-8 max-w-xl mx-auto">
            Discover trusted local professionals for plumbing, cleaning, food, health, and more.
          </p>

          {/* Large search bar */}
          <div className="max-w-2xl mx-auto mb-10">
            <SearchBar placeholder="What service do you need?" large />
          </div>

          {/* 5-column category icon grid */}
          <div className="flex justify-center gap-3 flex-wrap">
            {categories.slice(0, 5).map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className={`flex flex-col items-center gap-2 w-[88px] py-3.5 rounded-2xl shadow-clay-sm hover:shadow-clay-md hover:scale-105 active:scale-95 transition-all ${
                  catBg[cat.slug] ?? 'bg-gray-100'
                }`}
              >
                <span className="text-2xl">{cat.emoji}</span>
                <span className="text-xs font-semibold leading-tight text-center">
                  {cat.label}
                </span>
              </Link>
            ))}
            <Link
              href="/explore"
              className="flex flex-col items-center gap-2 w-[88px] py-3.5 bg-violet-500 text-white rounded-2xl shadow-clay-btn hover:scale-105 active:scale-95 transition-all"
            >
              <span className="text-2xl font-bold">→</span>
              <span className="text-xs font-semibold">View All</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
