import Link from 'next/link';
import { MapPin } from 'lucide-react';

const links: Record<string, string[]> = {
  Company: ['About', 'How it works', 'Blog', 'Careers'],
  Services: ['Add listing', 'For businesses', 'Pricing', 'API'],
  Categories: ['Plumbers', 'Restaurants', 'Doctors', 'Hair & Beauty'],
  Support: ['Help Center', 'Contact us', 'Privacy Policy', 'Terms'],
};

export default function Footer() {
  return (
    <footer className="hidden md:block bg-white border-t border-gray-100 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-5 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl shadow-clay-sm flex items-center justify-center">
                <MapPin size={18} className="text-white" />
              </div>
              <span className="text-xl font-extrabold bg-gradient-to-r from-violet-600 to-purple-500 bg-clip-text text-transparent">
                Servio
              </span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              Discover trusted local professionals in your city.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="font-bold text-gray-900 text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm text-gray-500 hover:text-violet-600 transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-100 mt-10 pt-6 flex items-center justify-between">
          <p className="text-xs text-gray-400">© 2026 Servio. All rights reserved.</p>
          <p className="text-xs text-gray-400">Made with ♥ for local communities</p>
        </div>
      </div>
    </footer>
  );
}
