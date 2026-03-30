import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getListingsByCategory, getCategoryBySlug, categories } from '@/data/listings';
import type { Category } from '@/data/listings';
import ServiceCard from '@/components/ServiceCard';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return {};
  return {
    title: `${cat.emoji} ${cat.label} Near You`,
    description: `Find the best ${cat.label.toLowerCase()} services in your area. Browse ratings, reviews, and contact information.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) notFound();

  const catListings = getListingsByCategory(slug as Category);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Back */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-violet-600 mb-6 transition-colors"
      >
        <ArrowLeft size={16} /> Home
      </Link>

      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-4 mb-3">
          <div className="w-16 h-16 bg-white rounded-3xl shadow-clay-md flex items-center justify-center text-3xl">
            {cat.emoji}
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">{cat.label}</h1>
            <p className="text-gray-500 text-sm">
              {catListings.length} service{catListings.length !== 1 ? 's' : ''} available near you
            </p>
          </div>
        </div>
      </header>

      {/* Other categories row */}
      <section className="mb-8">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Other Categories</p>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories
            .filter((c) => c.slug !== slug)
            .map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="flex items-center gap-2 px-4 py-2 bg-white rounded-2xl shadow-clay-sm hover:shadow-clay-md text-sm font-semibold text-gray-700 whitespace-nowrap transition-all hover:scale-105 active:scale-95"
              >
                <span>{c.emoji}</span>
                <span>{c.label}</span>
              </Link>
            ))}
        </div>
      </section>

      {/* Listings grid */}
      {catListings.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">{cat.emoji}</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">No {cat.label} listed yet</h3>
          <p className="text-gray-500 mb-6">Be the first to add your service!</p>
          <Link
            href="/add-listing"
            className="inline-flex items-center gap-2 bg-violet-500 text-white font-bold px-6 py-3 rounded-full shadow-clay-btn hover:scale-105 active:scale-95 transition-all"
          >
            Add Listing
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {catListings.map((listing) => (
            <ServiceCard key={listing.id} listing={listing} />
          ))}
        </div>
      )}
    </div>
  );
}
