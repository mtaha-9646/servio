import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, MapPin, BadgeCheck, ArrowLeft, Share2, Bookmark, Star } from 'lucide-react';
import { getListingById, listings, categories } from '@/data/listings';
import RatingStars from '@/components/RatingStars';
import ReviewCard from '@/components/ReviewCard';
import type { Review } from '@/components/ReviewCard';
import ServiceCard from '@/components/ServiceCard';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return listings.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const listing = getListingById(id);
  if (!listing) return {};
  return {
    title: `${listing.name} — ${listing.category}`,
    description: listing.description,
    openGraph: {
      title: listing.name,
      description: listing.description,
      images: [{ url: listing.image }],
    },
  };
}

const mockReviews: Review[] = [
  {
    id: 'r1',
    author: 'Sarah M.',
    avatar: '',
    rating: 5,
    date: 'Mar 2026',
    text: 'Absolutely fantastic service! Professional, punctual, and the quality of work was outstanding. Will definitely use again.',
  },
  {
    id: 'r2',
    author: 'James T.',
    avatar: '',
    rating: 5,
    date: 'Feb 2026',
    text: 'Very impressed with the team. They were knowledgeable, efficient, and left the place spotless. Highly recommend!',
  },
  {
    id: 'r3',
    author: 'Priya K.',
    avatar: '',
    rating: 4,
    date: 'Jan 2026',
    text: 'Great experience overall. Communication was clear and the work was done to a high standard. Minor delay but not a dealbreaker.',
  },
  {
    id: 'r4',
    author: 'Carlos R.',
    avatar: '',
    rating: 5,
    date: 'Dec 2025',
    text: "Top-notch professionals. I've used other services before but this was by far the best. Fair pricing too.",
  },
];

const priceColors: Record<string, string> = {
  $: 'text-emerald-600 bg-emerald-50',
  $$: 'text-amber-600 bg-amber-50',
  $$$: 'text-orange-600 bg-orange-50',
  $$$$: 'text-red-600 bg-red-50',
};

export default async function ListingPage({ params }: Props) {
  const { id } = await params;
  const listing = getListingById(id);
  if (!listing) notFound();

  const cat = categories.find((c) => c.slug === listing.category);
  const related = listings
    .filter((l) => l.category === listing.category && l.id !== listing.id)
    .slice(0, 4);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: listing.name,
    description: listing.description,
    image: listing.image,
    telephone: listing.phone,
    address: { '@type': 'PostalAddress', streetAddress: listing.address },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: listing.rating,
      reviewCount: listing.reviewCount,
    },
    priceRange: listing.priceRange,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <article className="max-w-5xl mx-auto px-4 py-5 md:py-7">
        {/* Back */}
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-violet-600 mb-5 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Explore
        </Link>

        {/* Hero image */}
        <div className="relative w-full h-56 md:h-80 rounded-3xl overflow-hidden shadow-clay-md mb-6">
          <Image
            src={listing.image}
            alt={listing.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
          {listing.isFeatured && (
            <div className="absolute top-4 left-4 bg-violet-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-clay-sm">
              Featured
            </div>
          )}
        </div>

        {/* 2-column desktop layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* ── Left: main content ── */}
          <div className="md:col-span-2 space-y-5">
            {/* Title & meta card */}
            <div className="bg-white rounded-3xl p-5 md:p-6 shadow-clay-md">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    {cat && (
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${cat.color}`}>
                        {cat.emoji} {cat.label}
                      </span>
                    )}
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${priceColors[listing.priceRange]}`}
                    >
                      {listing.priceRange}
                    </span>
                    {listing.isVerified && (
                      <span className="flex items-center gap-1 text-xs text-violet-600 font-semibold">
                        <BadgeCheck size={14} /> Verified
                      </span>
                    )}
                  </div>
                  <h1 className="text-xl md:text-2xl font-extrabold text-gray-900">
                    {listing.name}
                  </h1>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-2xl hover:bg-gray-200 transition-colors"
                    aria-label="Save"
                  >
                    <Bookmark size={16} className="text-gray-600" />
                  </button>
                  <button
                    className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-2xl hover:bg-gray-200 transition-colors"
                    aria-label="Share"
                  >
                    <Share2 size={16} className="text-gray-600" />
                  </button>
                </div>
              </div>

              <RatingStars rating={listing.rating} reviewCount={listing.reviewCount} size={16} />

              <div className="flex items-center gap-1.5 mt-3 text-sm text-gray-500">
                <MapPin size={14} className="flex-shrink-0" />
                <span>{listing.address}</span>
                <span className="text-gray-300 mx-1">·</span>
                <span>{listing.distance} away</span>
              </div>

              <p className="mt-4 text-gray-600 leading-relaxed text-sm md:text-base">
                {listing.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {listing.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-violet-50 text-violet-700 text-xs font-semibold rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-clay-md">
              <div className="h-44 bg-gradient-to-br from-emerald-50 to-teal-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">🗺️</div>
                  <p className="text-sm font-semibold text-gray-500">Map View</p>
                  <p className="text-xs text-gray-400">{listing.address}</p>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-extrabold text-gray-900">Reviews</h2>
                <div className="flex items-center gap-1">
                  <Star size={16} className="fill-amber-400 text-amber-400" />
                  <span className="font-bold text-gray-800">{listing.rating}</span>
                  <span className="text-gray-400 text-sm">({listing.reviewCount})</span>
                </div>
              </div>
              <div className="space-y-3">
                {mockReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </section>
          </div>

          {/* ── Right: sticky contact card (desktop only) ── */}
          <aside className="hidden md:block space-y-4">
            <div className="bg-white rounded-3xl p-5 shadow-clay-md sticky top-24">
              <h3 className="font-bold text-gray-900 mb-4">Contact</h3>
              <a
                href={`tel:${listing.phone}`}
                className="flex items-center justify-center gap-2 w-full py-3.5 bg-gradient-to-br from-violet-500 to-purple-600 text-white font-bold rounded-2xl shadow-clay-btn hover:scale-105 active:scale-95 transition-all mb-3"
              >
                <Phone size={18} /> Call Now
              </a>
              <div className="flex items-center gap-2 text-sm text-gray-500 justify-center">
                <Phone size={13} />
                <span>{listing.phone}</span>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0 text-gray-400" />
                  <span>{listing.address}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related services */}
        {related.length > 0 && (
          <section className="mt-10 mb-24 md:mb-0">
            <h2 className="text-xl font-extrabold text-gray-900 mb-5">
              More {cat?.label} Services
            </h2>
            {/* Mobile: 2-col compact */}
            <div className="grid grid-cols-2 gap-2.5 md:hidden">
              {related.map((r) => (
                <ServiceCard key={r.id} listing={r} compact />
              ))}
            </div>
            {/* Desktop: 4-col full */}
            <div className="hidden md:grid md:grid-cols-4 gap-4">
              {related.map((r) => (
                <ServiceCard key={r.id} listing={r} />
              ))}
            </div>
          </section>
        )}
      </article>

      {/* ── Mobile floating CTA ── fixed above bottom nav */}
      <div className="md:hidden fixed bottom-[80px] left-0 right-0 px-3 z-30">
        <a
          href={`tel:${listing.phone}`}
          className="flex items-center justify-center gap-2.5 w-full py-4 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-bold rounded-2xl shadow-clay-lg active:scale-[0.98] transition-all text-base"
        >
          <Phone size={20} />
          Call Now — {listing.phone}
        </a>
      </div>
    </>
  );
}
