'use client';

import Link from 'next/link';
import { useState } from 'react';

interface Props {
  logoText?: string;
  logoSubtext?: string;
}

export default function Navbar({ logoText = 'Centaurus', logoSubtext = 'Luxury Living' }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex flex-col leading-none">
            <span className="font-display text-2xl md:text-3xl text-stone-900 font-semibold transition-colors duration-300">
              {logoText}
            </span>
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-gold-500 font-medium transition-colors duration-300">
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
            <a href="tel:+923125793832" className="font-body text-stone-900 font-semibold py-2">Contact Us</a>
          </div>
        )}
      </div>
    </header>
  );
}