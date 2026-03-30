import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import ServiceCard from '@/components/ServiceCard';
import CategoryChip from '@/components/CategoryChip';
import AddToHomeBanner from '@/components/AddToHomeBanner';
import { getFeaturedListings, listings, categories } from '@/data/listings';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Servio — Find Local Services Near You',
  description:
    'Discover trusted local professionals for plumbing, cleaning, restaurants, health care, and more — all in one place.',
};

export default function HomePage() {
  const featured = getFeaturedListings();
  const topRated = [...listings].sort((a, b) => b.rating - a.rating).slice(0, 8);

  return (
    <>
      <HeroSection />
      <AddToHomeBanner />

      {/* ── Browse Categories ── */}
      <section className="py-5 md:py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-3 md:mb-5">
            <div>
              <h2 className="text-[17px] md:text-2xl font-extrabold text-gray-900">
                Browse Categories
              </h2>
              <p className="text-xs md:text-sm text-gray-500 mt-0.5">
                Find exactly what you need
              </p>
            </div>
          </div>
          <div className="flex gap-2 md:gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap">
            {categories.map((cat) => (
              <CategoryChip key={cat.slug} slug={cat.slug} href={`/category/${cat.slug}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Services ── */}
      <section className="py-4 md:py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-3 md:mb-5">
            <div>
              <h2 className="text-[17px] md:text-2xl font-extrabold text-gray-900">
                Featured Services
              </h2>
              <p className="text-xs md:text-sm text-gray-500 mt-0.5">
                Hand-picked top providers
              </p>
            </div>
            <Link
              href="/explore?featured=true"
              className="text-violet-600 text-sm font-semibold hover:text-violet-700 transition-colors"
            >
              View all →
            </Link>
          </div>

          {/* Mobile: 2-column compact grid */}
          <div className="grid grid-cols-2 gap-2.5 md:hidden">
            {featured.map((listing) => (
              <ServiceCard key={listing.id} listing={listing} compact />
            ))}
          </div>

          {/* Desktop: horizontal scroll, large cards */}
          <div className="hidden md:flex gap-5 overflow-x-auto pb-3 scrollbar-hide">
            {featured.map((listing) => (
              <div key={listing.id} className="flex-shrink-0 w-72">
                <ServiceCard listing={listing} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Top Rated ── */}
      <section className="py-4 md:py-8 px-4 bg-gradient-to-br from-violet-50 to-purple-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-3 md:mb-5">
            <div>
              <h2 className="text-[17px] md:text-2xl font-extrabold text-gray-900">Top Rated</h2>
              <p className="text-xs md:text-sm text-gray-500 mt-0.5">
                Highest rated by our community
              </p>
            </div>
            <Link
              href="/explore?sort=rating"
              className="text-violet-600 text-sm font-semibold hover:text-violet-700 transition-colors"
            >
              View all →
            </Link>
          </div>

          {/* Mobile: 2-col compact */}
          <div className="grid grid-cols-2 gap-2.5 md:hidden">
            {topRated.map((listing) => (
              <ServiceCard key={listing.id} listing={listing} compact />
            ))}
          </div>

          {/* Desktop: 3-col then 4-col, full-size cards */}
          <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            {topRated.map((listing) => (
              <ServiceCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-8 md:py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-3xl p-6 md:p-8 text-center shadow-clay-lg relative overflow-hidden">
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-white/10 rounded-full pointer-events-none" />
            <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2 relative">
              Own a Business?
            </h2>
            <p className="text-violet-100 text-sm md:text-base mb-5 relative">
              List your service on Servio and reach thousands of local customers for free.
            </p>
            <Link
              href="/add-listing"
              className="inline-flex items-center gap-2 bg-white text-violet-600 font-bold px-6 md:px-8 py-3 rounded-full shadow-clay-btn hover:scale-105 active:scale-95 transition-all text-sm md:text-base"
            >
              Add Your Listing →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
