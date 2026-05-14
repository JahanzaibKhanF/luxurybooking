// components/public/Navbar.tsx
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

interface Props {
  logoText?: string;
  logoSubtext?: string;
}

export default function Navbar({ logoText = 'Centaurus', logoSubtext = 'Luxury Living' }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // On the homepage the hero image is behind the navbar — use transparent→white.
  // On other pages (about, terms, apartment detail) the background is light/stone,
  // so we always show the solid white style regardless of scroll.
  const isHomePage = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const useDarkText = !isHomePage || scrolled;

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        useDarkText
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100'
          : 'bg-gradient-to-b from-black/50 to-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span
              className={clsx(
                'font-display text-2xl md:text-3xl transition-colors duration-300',
                useDarkText ? 'text-stone-900' : 'text-white drop-shadow-sm'
              )}
            >
              {logoText}
            </span>
            <span
              className={clsx(
                'font-body text-[10px] tracking-[0.3em] uppercase transition-colors duration-300',
                useDarkText ? 'text-gold-500' : 'text-gold-300'
              )}
            >
              {logoSubtext}
            </span>
          </Link>

          {/* Desktop nav */}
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
                className={clsx(
                  'font-body text-sm tracking-wide transition-colors duration-300',
                  useDarkText
                    ? 'text-stone-600 hover:text-stone-900'
                    : 'text-white/90 hover:text-white drop-shadow-sm'
                )}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:+923125793832"
              className={clsx(
                'font-body text-sm px-5 py-2.5 rounded-full border transition-all duration-300',
                useDarkText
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
            <div className={clsx('w-5 h-0.5 mb-1.5 transition-all duration-300', useDarkText ? 'bg-stone-900' : 'bg-white')} />
            <div className={clsx('w-5 h-0.5 mb-1.5 transition-all duration-300', useDarkText ? 'bg-stone-900' : 'bg-white')} />
            <div className={clsx('w-5 h-0.5 transition-all duration-300', useDarkText ? 'bg-stone-900' : 'bg-white')} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 py-4 flex flex-col gap-4 px-4">
            <Link href="/" className="font-body text-stone-700 py-2" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link href="/#apartments" className="font-body text-stone-700 py-2" onClick={() => setMenuOpen(false)}>Apartments</Link>
            <Link href="/about" className="font-body text-stone-700 py-2" onClick={() => setMenuOpen(false)}>About Us</Link>
            <Link href="/terms" className="font-body text-stone-700 py-2" onClick={() => setMenuOpen(false)}>Terms</Link>
            <Link href="/privacy" className="font-body text-stone-700 py-2" onClick={() => setMenuOpen(false)}>Privacy Policy</Link>
            
            <a href="tel:+923125793832" className="font-body text-stone-900 font-medium py-2">Contact Us</a>
          </div>
        )}
      </div>
    </header>
  );
}
