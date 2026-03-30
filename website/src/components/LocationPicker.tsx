'use client';

import { useState } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';

const cities = ['London', 'Manchester', 'Birmingham', 'Leeds', 'Glasgow', 'Liverpool', 'Bristol'];

export default function LocationPicker() {
  const [open, setOpen] = useState(false);
  const [city, setCity] = useState('London');

  return (
    <div className="relative flex-shrink-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-2 bg-white rounded-full shadow-clay-sm hover:shadow-clay-md text-sm font-semibold text-gray-700 transition-all active:scale-95 whitespace-nowrap"
      >
        <MapPin size={14} className="text-violet-500" />
        <span>{city}</span>
        <ChevronDown size={12} className="text-gray-400" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute top-full mt-2 left-0 w-44 bg-white rounded-2xl shadow-clay-lg z-50 py-2">
            {cities.map((c) => (
              <button
                key={c}
                onClick={() => { setCity(c); setOpen(false); }}
                className={`w-full px-4 py-2.5 text-sm text-left hover:bg-violet-50 transition-colors ${
                  c === city ? 'text-violet-600 font-semibold' : 'text-gray-700'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
