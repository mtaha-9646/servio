'use client';

import { useState } from 'react';
import { categories } from '@/data/listings';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AddListingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    businessName: '',
    category: '',
    description: '',
    address: '',
    phone: '',
    priceRange: '',
    website: '',
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-3xl p-10 shadow-clay-lg">
          <CheckCircle size={56} className="text-emerald-500 mx-auto mb-4" />
          <h1 className="text-2xl font-extrabold text-gray-900 mb-2">Listing Submitted!</h1>
          <p className="text-gray-500 mb-6">
            Thank you! Your listing is under review. We&apos;ll get back to you within 24 hours.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-gradient-to-br from-violet-500 to-purple-600 text-white font-bold px-8 py-3 rounded-full shadow-clay-btn hover:scale-105 active:scale-95 transition-all"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-violet-600 mb-6 transition-colors"
      >
        <ArrowLeft size={16} /> Home
      </Link>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-1">Add Your Business</h1>
        <p className="text-gray-500">Reach thousands of customers in your area. It&apos;s free!</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Business Name */}
        <div className="bg-white rounded-3xl p-5 shadow-clay-md space-y-4">
          <h2 className="font-bold text-gray-800">Basic Information</h2>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Business Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="businessName"
              value={form.businessName}
              onChange={handleChange}
              required
              placeholder="e.g. Joe's Plumbing Services"
              className="w-full px-4 py-3 bg-gray-50 rounded-2xl text-sm outline-none focus:bg-white focus:shadow-clay-sm transition-all border border-gray-100 focus:border-violet-200"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Category <span className="text-red-400">*</span>
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-gray-50 rounded-2xl text-sm outline-none focus:bg-white focus:shadow-clay-sm transition-all border border-gray-100 focus:border-violet-200 appearance-none"
            >
              <option value="">Select a category...</option>
              {categories.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.emoji} {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Description <span className="text-red-400">*</span>
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              rows={3}
              placeholder="Describe your services, specialties, and what sets you apart..."
              className="w-full px-4 py-3 bg-gray-50 rounded-2xl text-sm outline-none focus:bg-white focus:shadow-clay-sm transition-all border border-gray-100 focus:border-violet-200 resize-none"
            />
          </div>
        </div>

        {/* Contact & Location */}
        <div className="bg-white rounded-3xl p-5 shadow-clay-md space-y-4">
          <h2 className="font-bold text-gray-800">Contact & Location</h2>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Address <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              required
              placeholder="123 Main Street, Your City"
              className="w-full px-4 py-3 bg-gray-50 rounded-2xl text-sm outline-none focus:bg-white focus:shadow-clay-sm transition-all border border-gray-100 focus:border-violet-200"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Phone <span className="text-red-400">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3 bg-gray-50 rounded-2xl text-sm outline-none focus:bg-white focus:shadow-clay-sm transition-all border border-gray-100 focus:border-violet-200"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Website</label>
              <input
                type="url"
                name="website"
                value={form.website}
                onChange={handleChange}
                placeholder="https://yoursite.com"
                className="w-full px-4 py-3 bg-gray-50 rounded-2xl text-sm outline-none focus:bg-white focus:shadow-clay-sm transition-all border border-gray-100 focus:border-violet-200"
              />
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-white rounded-3xl p-5 shadow-clay-md">
          <h2 className="font-bold text-gray-800 mb-4">Pricing</h2>
          <div className="flex gap-3">
            {(['$', '$$', '$$$', '$$$$'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, priceRange: p }))}
                className={`flex-1 py-3 rounded-2xl text-sm font-bold transition-all ${
                  form.priceRange === p
                    ? 'bg-violet-500 text-white shadow-clay-btn'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-2">$ = budget, $$$$ = premium</p>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-4 bg-gradient-to-br from-violet-500 to-purple-600 text-white font-bold text-base rounded-2xl shadow-clay-btn hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          Submit Listing →
        </button>
        <p className="text-center text-xs text-gray-400">
          By submitting, you agree to our Terms of Service. Listings are reviewed within 24 hours.
        </p>
      </form>
    </div>
  );
}
