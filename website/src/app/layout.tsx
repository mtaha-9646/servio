import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://servio.app'),
  title: {
    default: 'Servio — Find Local Services Near You',
    template: '%s | Servio',
  },
  description:
    'Discover trusted local professionals for plumbing, cleaning, restaurants, health care, and more — all in one place.',
  keywords: ['local services', 'find professionals', 'home services', 'restaurants', 'doctors', 'plumbers'],
  openGraph: {
    type: 'website',
    siteName: 'Servio',
    title: 'Servio — Find Local Services Near You',
    description:
      'Discover trusted local professionals for plumbing, cleaning, restaurants, health care, and more.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Servio — Find Local Services Near You',
    description: 'Discover trusted local professionals near you.',
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Servio',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#7c3aed',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#faf8f5]">
        <Navbar />
        <main className="flex-1 pb-24 md:pb-0">{children}</main>
        <BottomNav />
        <Footer />
      </body>
    </html>
  );
}
