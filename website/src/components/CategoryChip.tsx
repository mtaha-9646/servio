'use client';

import Link from 'next/link';
import { categories } from '@/data/listings';

interface CategoryChipProps {
  slug: string;
  active?: boolean;
  onClick?: () => void;
  href?: string;
}

const catBg: Record<string, string> = {
  plumbers: 'bg-blue-100 text-blue-700 hover:bg-blue-200',
  electricians: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200',
  restaurants: 'bg-red-100 text-red-700 hover:bg-red-200',
  doctors: 'bg-green-100 text-green-700 hover:bg-green-200',
  'auto-repair': 'bg-gray-100 text-gray-700 hover:bg-gray-200',
  'hair-beauty': 'bg-pink-100 text-pink-700 hover:bg-pink-200',
  'home-cleaning': 'bg-sky-100 text-sky-700 hover:bg-sky-200',
  'tech-support': 'bg-violet-100 text-violet-700 hover:bg-violet-200',
  landscaping: 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200',
  'pet-services': 'bg-orange-100 text-orange-700 hover:bg-orange-200',
};

export default function CategoryChip({ slug, active = false, onClick, href }: CategoryChipProps) {
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return null;

  const base =
    'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 active:scale-95 select-none shadow-clay-sm';
  const activeClass = 'bg-violet-500 text-white shadow-clay-btn scale-105';
  const inactiveClass = `${catBg[slug] ?? 'bg-white text-gray-700 hover:bg-gray-50'} hover:scale-105`;

  const content = (
    <>
      <span className="text-base">{cat.emoji}</span>
      <span>{cat.label}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${base} ${active ? activeClass : inactiveClass}`}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={`${base} ${active ? activeClass : inactiveClass}`}>
      {content}
    </button>
  );
}
