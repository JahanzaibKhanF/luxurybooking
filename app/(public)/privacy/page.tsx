// app/(public)/privacy/page.tsx
import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Privacy Policy | Centaurus Luxury Living',
  description:
    'Privacy policy for Centaurus Luxury Living — how we collect, use, and protect guest information for check-in at The Centaurus, Islamabad.',
};

interface PrivacySection {
  id: string;
  number: string;
  title: string;
  iconPath: string;
  body: string;
}

const DEFAULT_SECTIONS: PrivacySection[] = [
  {
    id: 'p1',
    number: '01',
    title: 'What Information We Collect',
    iconPath:
      'M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0',
    body: 'We collect only the minimum information necessary to process your booking and facilitate your check-in at The Centaurus. This includes your National Identity Card (NIC) or Passport number (for identity verification at building entry) and your phone number or contact details (so we can reach you about your reservation).',
  },
  {
    id: 'p2',
    number: '02',
    title: 'How Your ID Is Handled',
    iconPath:
      'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    body: 'Your original physical National ID Card or Passport is inspected in person by the Centaurus building lobby or security team at the time of check-in. This is a mandatory building entry requirement enforced by The Centaurus management, not by us. The lobby team may retain a photocopy of your ID as part of the building\'s security records. We provide your identification details to the building\'s entry team solely to satisfy this requirement.',
  },
  {
    id: 'p3',
    number: '03',
    title: 'How Your Contact Number Is Used',
    iconPath:
      'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
    body: 'Your phone number is used exclusively to contact you regarding your booking — for example, to confirm your reservation, coordinate check-in timing, or communicate any important updates about your stay. We do not use your contact number for marketing, and we do not share it with third parties.',
  },
  {
    id: 'p4',
    number: '04',
    title: 'We Do Not Share Your Data',
    iconPath:
      'M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636',
    body: 'We do not sell, rent, trade, or otherwise share your personal information with any third parties, advertisers, or external organisations. The only exception is providing your ID details to The Centaurus building security team as required for entry — a process controlled by the building, not by us.',
  },
  {
    id: 'p5',
    number: '05',
    title: 'Data Retention',
    iconPath:
      'M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8l1.376 12.375A2 2 0 007.371 22h9.258a2 2 0 001.995-1.625L20 8M10 12v6m4-6v6',
    body: 'We retain your booking and contact details only for as long as necessary to fulfil your reservation and comply with any legal obligations. Booking records are kept for standard accounting and administrative purposes. You may contact us at any time to request the deletion of your personal information from our records.',
  },
  {
    id: 'p6',
    number: '06',
    title: 'Contact & Questions',
    iconPath:
      'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
    body: 'If you have any questions about how your information is handled, please contact us at centaurusluxuryliving@gmail.com or call +92 312 5793832. We are happy to clarify anything about our privacy practices.',
  },
];

async function getPrivacySections(): Promise<PrivacySection[]> {
  try {
    const setting = await prisma.setting.findUnique({ where: { key: 'page_sections_privacy' } });
    if (setting) return JSON.parse(setting.value);
  } catch {}
  return DEFAULT_SECTIONS;
}

export default async function PrivacyPage() {
  const sections = await getPrivacySections();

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
            Privacy{' '}
            <span className="italic text-gold-400">Policy</span>
          </h1>
          <p className="font-body text-stone-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            We collect only what is necessary to manage your booking and ensure
            smooth entry into The Centaurus. Your information stays with us.
          </p>
        </div>
      </section>

      {/* ── Intro ── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-4">
        <p className="font-body text-stone-600 text-sm leading-relaxed border-l-2 border-gold-400 pl-5">
          Centaurus Luxury Living takes the privacy of its guests seriously. This
          page explains exactly what personal data we collect, why we collect it,
          and how it is handled — so you can make an informed decision before
          booking with us.
        </p>
      </section>

      {/* ── Sections ── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {sections.map((sec) => (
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

            {/* Body */}
            <div className="px-8 py-6">
              <p className="font-body text-stone-600 text-sm leading-relaxed">{sec.body}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ── Last updated + contact ── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-6">
        <p className="font-body text-xs text-stone-400 text-center">
          Last updated: May 2026 &nbsp;·&nbsp; Centaurus Luxury Living, Islamabad, Pakistan
        </p>
        <div className="text-center">
          <p className="font-body text-stone-500 text-sm mb-3">
            Questions about how we handle your data? We&apos;re happy to help.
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
