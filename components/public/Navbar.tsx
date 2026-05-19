'use client';

import Link from 'next/link';
import { useState } from 'react';
import { MapPin } from 'lucide-react';

interface Props {
  logoText?: string;
  logoSubtext?: string;
  officeLocationName?: string;
  officeMapLink?: string;
}

export default function Navbar({
  logoText = 'Centaurus',
  logoSubtext = 'Luxury Living',
  officeLocationName,
  officeMapLink,
}: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex flex-col leading-none">
            <span className="font-display text-2xl md:text-3xl text-stone-900 transition-colors duration-300">
              {logoText}
            </span>
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-gold-500 transition-colors duration-300">
              {logoSubtext}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {[
              { href: '/', label: 'Home' },
              { href: '/#apartments', label: 'Apartments' },
              { href: '/about', label: 'About Us' },
              { href: '/terms', label: 'Terms' },
              { href: '/privacy', label: 'Privacy Policy' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-sm tracking-wide text-stone-600 hover:text-stone-900 font-medium transition-colors duration-300"
              >
                {item.label}
              </Link>
            ))}

            {/* Location chip */}
            {officeLocationName && (
              officeMapLink ? (
                <a
                  href={officeMapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-body text-xs text-stone-500 hover:text-stone-800 transition-colors duration-300 border border-stone-200 rounded-full px-3 py-1.5 hover:border-stone-400"
                  title="Open in Maps"
                >
                  <MapPin className="w-3 h-3 text-gold-500 flex-shrink-0" />
                  <span className="tracking-wide">{officeLocationName}</span>
                </a>
              ) : (
                <span className="flex items-center gap-1.5 font-body text-xs text-stone-500 border border-stone-200 rounded-full px-3 py-1.5">
                  <MapPin className="w-3 h-3 text-gold-500 flex-shrink-0" />
                  <span className="tracking-wide">{officeLocationName}</span>
                </span>
              )
            )}

            <a
              href="tel:+923125793832"
              className="font-body text-sm px-5 py-2.5 rounded-full border border-stone-900 text-stone-900 font-medium hover:bg-stone-900 hover:text-white transition-all duration-300"
            >
              Contact Us
            </a>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            <div className="w-5 h-0.5 mb-1.5 bg-stone-900 transition-all duration-300" />
            <div className="w-5 h-0.5 mb-1.5 bg-stone-900 transition-all duration-300" />
            <div className="w-5 h-0.5 bg-stone-900 transition-all duration-300" />
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 py-4 flex flex-col gap-4 px-4">
            <Link href="/" className="font-body text-stone-700 font-medium py-2" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link href="/#apartments" className="font-body text-stone-700 font-medium py-2" onClick={() => setMenuOpen(false)}>Apartments</Link>
            <Link href="/about" className="font-body text-stone-700 font-medium py-2" onClick={() => setMenuOpen(false)}>About Us</Link>
            <Link href="/terms" className="font-body text-stone-700 font-medium py-2" onClick={() => setMenuOpen(false)}>Terms</Link>
            <Link href="/privacy" className="font-body text-stone-700 font-medium py-2" onClick={() => setMenuOpen(false)}>Privacy Policy</Link>
            {officeLocationName && (
              officeMapLink ? (
                <a
                  href={officeMapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-body text-stone-600 py-2"
                  onClick={() => setMenuOpen(false)}
                >
                  <MapPin className="w-4 h-4 text-gold-500" />
                  {officeLocationName}
                </a>
              ) : (
                <span className="flex items-center gap-2 font-body text-stone-600 py-2">
                  <MapPin className="w-4 h-4 text-gold-500" />
                  {officeLocationName}
                </span>
              )
            )}
            <a href="tel:+923125793832" className="font-body text-stone-900 font-medium py-2">Contact Us</a>
          </div>
        )}
      </div>
    </header>
  );
}
