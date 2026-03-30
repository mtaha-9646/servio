'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, MapPin, Bookmark, User } from 'lucide-react';

const tabs = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/explore', icon: Compass, label: 'Explore' },
  { href: '/explore?nearby=true', icon: MapPin, label: 'Near Me' },
  { href: '/saved', icon: Bookmark, label: 'Saved' },
  { href: '/profile', icon: User, label: 'Profile' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 pb-safe">
      <div
        className="mx-3 mb-3 bg-white/95 backdrop-blur-2xl rounded-[28px] px-2 py-2"
        style={{
          boxShadow:
            '0 24px 64px rgba(0,0,0,0.18), 0 0 0 1px rgba(255,255,255,0.9) inset, 0 -2px 0 rgba(0,0,0,0.05) inset',
        }}
      >
        <div className="flex items-center justify-around">
          {tabs.map(({ href, icon: Icon, label }) => {
            const isActive =
              href === '/'
                ? pathname === '/'
                : pathname.startsWith(href.split('?')[0]);
            return (
              <Link
                key={label}
                href={href}
                className={`flex flex-col items-center gap-0.5 px-3 py-2.5 rounded-[22px] transition-all duration-300 min-w-[52px] justify-center relative ${
                  isActive ? 'text-white' : 'text-gray-400 hover:text-violet-500 active:scale-90'
                }`}
                aria-label={label}
              >
                {isActive && (
                  <>
                    {/* Glow layer */}
                    <span
                      className="absolute inset-0 rounded-[22px] opacity-40 blur-md"
                      style={{ background: 'linear-gradient(135deg, #7c3aed, #9333ea)' }}
                    />
                    {/* Solid layer */}
                    <span
                      className="absolute inset-0 rounded-[22px]"
                      style={{
                        background: 'linear-gradient(135deg, #7c3aed, #9333ea)',
                        boxShadow: '0 4px 16px rgba(124,58,237,0.45)',
                      }}
                    />
                  </>
                )}
                <Icon size={20} className="relative z-10 transition-transform duration-200" />
                <span className="text-[10px] font-bold relative z-10 tracking-tight">{label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
