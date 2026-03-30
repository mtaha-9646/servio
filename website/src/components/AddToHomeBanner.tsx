'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function AddToHomeBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem('pwa-banner-dismissed');
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
    const isMobile = window.innerWidth < 768;
    if (!dismissed && !isStandalone && isMobile) {
      setVisible(true);
    }
  }, []);

  function dismiss() {
    localStorage.setItem('pwa-banner-dismissed', '1');
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="md:hidden flex items-center gap-3 mx-3 mt-2 mb-1 px-4 py-3 bg-white rounded-2xl shadow-clay-sm border border-violet-100">
      <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-clay-sm">
        <span className="text-lg">📍</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold text-gray-900">Add Servio to Home Screen</p>
        <p className="text-xs text-gray-500 mt-0.5">Tap Share → &quot;Add to Home Screen&quot;</p>
      </div>
      <button
        onClick={dismiss}
        className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors active:scale-95"
        aria-label="Dismiss"
      >
        <X size={13} className="text-gray-500" />
      </button>
    </div>
  );
}
