// components/public/Navbar.tsx
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import clsx from 'clsx';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Check initial scroll position too (e.g. on page refresh with scroll)
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll(); // run immediately
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span
              className={clsx(
                'font-display text-2xl md:text-3xl transition-colors duration-300',
                scrolled ? 'text-stone-900' : 'text-white drop-shadow-sm'
              )}
            >
              Centaurus
            </span>
            <span
              className={clsx(
                'font-body text-[10px] tracking-[0.3em] uppercase transition-colors duration-300',
                scrolled ? 'text-gold-400' : 'text-gold-300'
              )}
            >
              Luxury Living
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { href: '/', label: 'Home' },
              { href: '/#apartments', label: 'Apartments' },
              { href: '/about', label: 'About Us' },
              { href: '/terms', label: 'Terms' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  'font-body text-sm tracking-wide transition-colors duration-300',
                  scrolled ? 'text-stone-600 hover:text-stone-900' : 'text-white/90 hover:text-white drop-shadow-sm'
                )}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:+923125793832"
              className={clsx(
                'font-body text-sm px-5 py-2.5 rounded-full border transition-all duration-300',
                scrolled
                  ? 'border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white'
                  : 'border-white/80 text-white hover:bg-white hover:text-stone-900'
              )}
            >
              Contact Us
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            <div className={clsx('w-5 h-0.5 mb-1.5 transition-all duration-300', scrolled ? 'bg-stone-900' : 'bg-white')} />
            <div className={clsx('w-5 h-0.5 mb-1.5 transition-all duration-300', scrolled ? 'bg-stone-900' : 'bg-white')} />
            <div className={clsx('w-5 h-0.5 transition-all duration-300', scrolled ? 'bg-stone-900' : 'bg-white')} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 py-4 flex flex-col gap-4 px-4">
            <Link href="/" className="font-body text-stone-700 py-2" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link href="/#apartments" className="font-body text-stone-700 py-2" onClick={() => setMenuOpen(false)}>
              Apartments
            </Link>
            <Link href="/about" className="font-body text-stone-700 py-2" onClick={() => setMenuOpen(false)}>
              About Us
            </Link>
            <Link href="/terms" className="font-body text-stone-700 py-2" onClick={() => setMenuOpen(false)}>
              Terms
            </Link>
            <a href="tel:+923125793832" className="font-body text-stone-900 font-medium py-2">
              Contact Us
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
