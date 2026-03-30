import Image from 'next/image';
import Link from 'next/link';
import { MapPin, BadgeCheck } from 'lucide-react';
import type { Listing } from '@/data/listings';
import { categories } from '@/data/listings';
import RatingStars from './RatingStars';

interface ServiceCardProps {
  listing: Listing;
  compact?: boolean;
}

const priceColors: Record<string, string> = {
  '$': 'text-emerald-600',
  '$$': 'text-amber-600',
  '$$$': 'text-orange-600',
  '$$$$': 'text-red-600',
};

function isOpenNow(id: string) {
  return parseInt(id) % 2 === 1;
}

export default function ServiceCard({ listing, compact = false }: ServiceCardProps) {
  const cat = categories.find((c) => c.slug === listing.category);
  const openNow = isOpenNow(listing.id);

  return (
    <Link href={`/listing/${listing.id}`} className="block group">
      <article className="bg-white rounded-3xl overflow-hidden shadow-clay-md hover:shadow-clay-lg transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.01] active:scale-[0.98] cursor-pointer h-full">
        {/* Image */}
        <div className={`relative overflow-hidden ${compact ? 'h-36' : 'h-44 md:h-48'}`}>
          <Image
            src={listing.image}
            alt={listing.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 45vw, 320px"
          />
          {listing.isFeatured && (
            <div className="absolute top-2.5 left-2.5 bg-violet-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-clay-sm">
              Featured
            </div>
          )}
          <div className="absolute top-2.5 right-2.5 flex flex-col gap-1 items-end">
            <div className="bg-white/90 backdrop-blur-sm text-[10px] font-bold px-2 py-0.5 rounded-full shadow-clay-sm">
              <span className={priceColors[listing.priceRange]}>{listing.priceRange}</span>
            </div>
            {openNow && (
              <div className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-clay-sm">
                Open
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        <div className={compact ? 'p-2.5' : 'p-4'}>
          <h3
            className={`font-bold text-gray-900 leading-tight line-clamp-1 flex items-center gap-1 mb-0.5 ${
              compact ? 'text-xs' : 'text-base'
            }`}
          >
            {listing.name}
            {listing.isVerified && (
              <BadgeCheck
                size={compact ? 12 : 16}
                className="text-violet-500 flex-shrink-0"
              />
            )}
          </h3>

          {cat && !compact && (
            <span
              className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2 ${cat.color}`}
            >
              {cat.emoji} {cat.label}
            </span>
          )}

          <RatingStars
            rating={listing.rating}
            reviewCount={compact ? undefined : listing.reviewCount}
            size={compact ? 11 : 14}
          />

          <div
            className={`flex items-center gap-1 mt-1 text-gray-500 ${
              compact ? 'text-[10px]' : 'text-xs mt-2'
            }`}
          >
            <MapPin size={compact ? 10 : 12} />
            <span>{listing.distance} away</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
