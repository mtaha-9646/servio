import Link from 'next/link';
import type { Listing } from '@/data/listings';
import ServiceCard from './ServiceCard';
import { ArrowRight } from 'lucide-react';

interface FeaturedSectionProps {
  title: string;
  subtitle?: string;
  listings: Listing[];
  viewAllHref?: string;
  horizontal?: boolean;
}

export default function FeaturedSection({
  title,
  subtitle,
  listings,
  viewAllHref = '/explore',
  horizontal = false,
}: FeaturedSectionProps) {
  return (
    <section className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">{title}</h2>
            {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
          </div>
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="flex items-center gap-1 text-violet-600 text-sm font-semibold hover:text-violet-700 transition-colors"
            >
              View all <ArrowRight size={14} />
            </Link>
          )}
        </div>

        {/* Cards */}
        {horizontal ? (
          <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:overflow-visible">
            {listings.map((listing) => (
              <div key={listing.id} className="flex-shrink-0 w-72 sm:w-auto">
                <ServiceCard listing={listing} />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {listings.map((listing) => (
              <ServiceCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
