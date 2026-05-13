// components/public/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Brand Section */}
          <div>
            <h3 className="font-display text-3xl mb-2">Centaurus</h3>
            <p className="font-body text-[10px] tracking-[0.3em] uppercase text-gold-400 mb-4">
              Luxury Living
            </p>
            <p className="font-body text-stone-400 text-sm leading-relaxed">
              Premium residences in the heart of Islamabad, offering unparalleled luxury and breathtaking views.
            </p>
          </div>

          {/* Quick Links Section */}
          <div>
            <h4 className="font-body text-sm uppercase tracking-widest text-stone-500 mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/#apartments', label: 'Apartments' },
                { href: '/about', label: 'About Us' },
                { href: '/terms', label: 'Terms & Conditions' },
                // { href: '/privacy', label: 'Privacy Policy' }, // Added for Google Ads Compliance
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-body text-stone-400 text-sm hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Disclaimer Section */}
          <div>
            <h4 className="font-body text-sm uppercase tracking-widest text-stone-500 mb-5">
              Contact
            </h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a href="tel:+923125793832" className="font-body text-stone-400 text-sm hover:text-white transition-colors block">
                  +92 312 5793832
                </a>
              </li>
              <li>
                <a href="mailto:centaurusluxuryliving@gmail.com" className="font-body text-stone-400 text-sm hover:text-white transition-colors block">
                  centaurusluxuryliving@gmail.com
                </a>
              </li>
              <li>
                <p className="font-body text-stone-400 text-sm leading-relaxed">
                  Apartment 1903, Tower 1, The Centaurus, Sector F-8,<br />Islamabad, Pakistan
                </p>
              </li>
              
              {/* This is the Legal Disclaimer for Google Ads */}
              <li className="pt-4 border-t border-stone-800/50">
                <p className="font-body text-stone-500 text-[11px] leading-relaxed italic">
                  <strong>Disclaimer:</strong> Centaurus Luxury Living is an independent rental management service. 
                  We are not affiliated with, or endorsed by, Pak Gulf Construction (Pvt) Ltd or the official 
                  Centaurus Residencia management.
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-stone-600 text-xs">
            © {new Date().getFullYear()} Centaurus Luxury Living. Managed by Ishtiaq Ali.
          </p>
          <Link
            href="/admin"
            className="font-body text-stone-700 text-xs hover:text-stone-500 transition-colors"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
