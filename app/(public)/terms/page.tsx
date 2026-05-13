// app/(public)/terms/page.tsx
import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Terms & Conditions | Centaurus Luxury Living',
  description:
    'Read the booking rules, refund policy, and terms of service for Centaurus Luxury Living — premium short-term apartment stays in The Centaurus, Islamabad.',
};

// Default sections shown before any admin edits
const DEFAULT_SECTIONS = [
  {
    id: 's1',
    number: '01',
    title: 'Booking & Identification',
    iconPath: 'M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0',
    items: [
      'All guests must present a Physical Original National ID Card or Passport at the time of check-in for building security and lobby entry.',
      'Digital copies or photos of identification are not accepted.',
      'Check-in time is 2:00 PM and check-out time is 12:00 PM (noon).',
    ],
  },
  {
    id: 's2',
    number: '02',
    title: 'Property Rules',
    iconPath: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    items: [
      'Illegal activities, loud parties, or behaviour that disturbs other residents are strictly prohibited.',
      'Visitors are allowed only between 7:00 AM and 10:00 PM. No overnight visitors are permitted.',
      'Guests are responsible for any damages caused to the property during their stay.',
    ],
  },
  {
    id: 's3',
    number: '03',
    title: 'Refund & Cancellation Policy',
    iconPath: 'M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6',
    items: [
      'Full Refund: If you cancel your booking at any time before check-in, we will provide a direct and full refund of your payment immediately.',
      'No Refund After Check-in: Once a guest has checked into the apartment, no refunds are provided for unused nights or early departures.',
      'Refund Processing: Approved refunds are sent back to your original payment method within 7 business days.',
    ],
  },
  {
    id: 's4',
    number: '04',
    title: 'Security Deposit',
    iconPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    items: [
      'A refundable security deposit may be required before check-in.',
      'The deposit is returned in full at check-out, provided there are no damages to the property.',
    ],
  },
];

async function getTermsSections() {
  try {
    const setting = await prisma.setting.findUnique({ where: { key: 'page_sections_terms' } });
    if (setting) return JSON.parse(setting.value);
  } catch {}
  return DEFAULT_SECTIONS;
}

export default async function TermsPage() {
  const sections = await getTermsSections();

  return (
    <div className="bg-stone-50 min-h-screen">
      {/* ── Hero Banner ── */}
      <section className="relative bg-stone-950 text-white py-28 px-4 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg,#d4a017 0,#d4a017 1px,transparent 0,transparent 50%)',
            backgroundSize: '8px 8px',
          }}
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400 mb-4">
            Legal
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-light leading-tight mb-6">
            Terms &amp;{' '}
            <span className="italic text-gold-400">Conditions</span>
          </h1>
          <p className="font-body text-stone-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Please read the following policies carefully before completing your
            booking with Centaurus Luxury Living.
          </p>
        </div>
      </section>

      {/* ── Intro ── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-4">
        <p className="font-body text-stone-600 text-sm leading-relaxed border-l-2 border-gold-400 pl-5">
          By booking with Centaurus Luxury Living, guests agree to the following
          rules and policies. These terms exist to ensure a safe, respectful, and
          exceptional experience for every guest and resident of The Centaurus.
        </p>
      </section>

      {/* ── Sections ── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {sections.map((sec: { id: string; number: string; title: string; iconPath: string; items: string[] }) => (
          <div
            key={sec.id}
            className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm"
          >
            {/* Header */}
            <div className="flex items-center gap-5 px-8 py-6 border-b border-stone-100 bg-stone-50">
              <span className="font-display text-5xl font-light text-stone-200 select-none leading-none">
                {sec.number}
              </span>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gold-400 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d={sec.iconPath} />
                  </svg>
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-light text-stone-900">
                  {sec.title}
                </h2>
              </div>
            </div>

            {/* Items */}
            <ul className="px-8 py-6 space-y-4">
              {sec.items.map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold-400 flex-shrink-0" />
                  <p className="font-body text-stone-600 text-sm leading-relaxed">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* ── Last updated + contact ── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-6">
        <p className="font-body text-xs text-stone-400 text-center">
          Last updated: June 2025 &nbsp;·&nbsp; Centaurus Luxury Living, Islamabad, Pakistan
        </p>
        <div className="text-center">
          <p className="font-body text-stone-500 text-sm mb-3">
            Questions about our policies? We&apos;re happy to help.
          </p>
          <a
            href="tel:+923125793832"
            className="inline-block font-body text-sm tracking-wide px-8 py-3 rounded-full bg-stone-900 text-white hover:bg-stone-800 transition-colors duration-300"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
