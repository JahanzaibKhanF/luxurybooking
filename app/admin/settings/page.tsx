// app/admin/settings/page.tsx
import { isAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import SettingsForm from '@/components/admin/SettingsForm';

// Default sections (copied from terms/about pages) so the editor pre-populates
const DEFAULT_TERMS_SECTIONS = [
  {
    id: 's1', type: 'terms-section', number: '01', title: 'Booking & Identification',
    iconPath: 'M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0',
    items: [
      'All guests must present a Physical Original National ID Card or Passport at the time of check-in.',
      'Digital copies or photos of identification are not accepted.',
      'Check-in time is 2:00 PM and check-out time is 12:00 PM (noon).',
    ],
  },
  {
    id: 's2', type: 'terms-section', number: '02', title: 'Property Rules',
    iconPath: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    items: [
      'Illegal activities, loud parties, or behaviour that disturbs other residents are strictly prohibited.',
      'Visitors are allowed only between 7:00 AM and 10:00 PM. No overnight visitors are permitted.',
      'Guests are responsible for any damages caused to the property during their stay.',
    ],
  },
  {
    id: 's3', type: 'terms-section', number: '03', title: 'Refund & Cancellation Policy',
    iconPath: 'M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6',
    items: [
      'Full Refund: If you cancel your booking at any time before check-in, we will provide a direct and full refund.',
      'No Refund After Check-in: Once a guest has checked into the apartment, no refunds are provided.',
      'Refund Processing: Approved refunds are sent back within 7 business days.',
    ],
  },
  {
    id: 's4', type: 'terms-section', number: '04', title: 'Security Deposit',
    iconPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    items: [
      'A refundable security deposit may be required before check-in.',
      'The deposit is returned in full at check-out, provided there are no damages to the property.',
    ],
  },
];

const DEFAULT_ABOUT_SECTIONS = [
  {
    id: 'a1', type: 'two-col', badge: 'Our Story', title: 'Who We Are',
    paragraphs: [
      'Centaurus Luxury Living is a premium property management and hospitality service owned and operated by <strong>Ishtiaq Ali</strong>. We specialise in high-end, short-term residential stays within <strong>The Centaurus, Islamabad</strong>.',
      'Our business currently manages a curated portfolio of <strong>10 luxury apartments</strong>, each selected and prepared to deliver a genuine five-star experience.',
    ],
  },
  {
    id: 'a2', type: 'two-col', badge: 'Our Authority', title: 'Legally Authorised',
    paragraphs: [
      'Every apartment in our portfolio is operated under a formal, written lease agreement with the respective unit owner.',
      'For example, our agreement for <strong>Apartment 1903</strong> specifically authorises short-term guest hosting.',
    ],
  },
  {
    id: 'a3', type: 'disclaimer', title: 'Independent Provider Disclaimer',
    body: '<strong>Centaurus Luxury Living is an independent rental agency.</strong> We are not owned by, affiliated with, or endorsed by PGCL or the central management of The Centaurus Mall.',
  },
  {
    id: 'a4', type: 'stats',
    stats: [
      { number: '10', label: 'Luxury Apartments' },
      { number: '5★', label: 'Guest Experience' },
      { number: '100%', label: 'Legal & Authorised' },
    ],
  },
];

export default async function SettingsPage() {
  if (!isAuthenticated()) redirect('/admin/login');

  const settings = await Promise.all([
    prisma.setting.findUnique({ where: { key: 'hero' } }),
    prisma.setting.findUnique({ where: { key: 'contact_phone' } }),
    prisma.setting.findUnique({ where: { key: 'contact_email' } }),
    prisma.setting.findUnique({ where: { key: 'terms_and_conditions' } }),
    prisma.setting.findUnique({ where: { key: 'home_heading' } }),
    prisma.setting.findUnique({ where: { key: 'home_subtext' } }),
    prisma.setting.findUnique({ where: { key: 'home_badge' } }),
    prisma.setting.findUnique({ where: { key: 'logo_text' } }),
    prisma.setting.findUnique({ where: { key: 'logo_subtext' } }),
    prisma.setting.findUnique({ where: { key: 'favicon_url' } }),
    prisma.setting.findUnique({ where: { key: 'page_sections_about' } }),
    prisma.setting.findUnique({ where: { key: 'page_sections_terms' } }),
  ]);

  const [
    heroSetting, phoneSetting, emailSetting, termsSetting,
    headingSetting, subtextSetting, badgeSetting,
    logoTextSetting, logoSubtextSetting, faviconSetting,
    aboutSectionsSetting, termsSectionsSetting,
  ] = settings;

  const heroImages: Array<{ url: string; publicId: string }> = heroSetting
    ? JSON.parse(heroSetting.value)
    : [];

  const aboutSections = aboutSectionsSetting
    ? JSON.parse(aboutSectionsSetting.value)
    : DEFAULT_ABOUT_SECTIONS;

  const termsSections = termsSectionsSetting
    ? JSON.parse(termsSectionsSetting.value)
    : DEFAULT_TERMS_SECTIONS;

  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-stone-900 mb-1">Settings</h1>
        <p className="font-body text-stone-500 text-sm">
          Manage homepage, page content, branding, and contact information.
        </p>
      </div>
      <SettingsForm
        heroImages={heroImages}
        phone={phoneSetting?.value ?? ''}
        email={emailSetting?.value ?? ''}
        terms={termsSetting?.value ?? ''}
        homeHeading={headingSetting?.value ?? 'Centaurus Luxury Living'}
        homeSubtext={subtextSetting?.value ?? 'Each apartment at Centaurus has been thoughtfully appointed to deliver an unparalleled experience of comfort and elegance.'}
        homeBadge={badgeSetting?.value ?? 'Our Collection'}
        logoText={logoTextSetting?.value ?? 'Centaurus'}
        logoSubtext={logoSubtextSetting?.value ?? 'Luxury Living'}
        faviconUrl={faviconSetting?.value ?? ''}
        aboutSections={aboutSections}
        termsSections={termsSections}
      />
    </div>
  );
}
