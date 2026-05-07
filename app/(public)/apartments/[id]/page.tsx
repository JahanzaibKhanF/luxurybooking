// app/(public)/apartments/[id]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import ContactSection from '@/components/public/ContactSection';
import ImageGallery from '@/components/public/ImageGallery';
import ShareButtons from '@/components/public/ShareButtons';

interface Props {
  params: { id: string };
}

function titleToSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

async function getApartment(id: string) {
  return prisma.apartment.findUnique({
    where: { id },
    include: { images: true },
  });
}

async function getContactInfo() {
  const [phone, email] = await Promise.all([
    prisma.setting.findUnique({ where: { key: 'contact_phone' } }),
    prisma.setting.findUnique({ where: { key: 'contact_email' } }),
  ]);
  return {
    phone: phone?.value ?? '+92 300 0000000',
    email: email?.value ?? 'info@centaurusapartments.com',
  };
}

export async function generateMetadata({ params }: Props) {
  const apt = await getApartment(params.id);
  if (!apt) return { title: 'Not Found' };
  const coverImg = apt.images.find((i) => i.id === apt.coverId) ?? apt.images[0];
  return {
    title: `${apt.title} – Centaurus Luxury Apartments Islamabad`,
    description: apt.description.slice(0, 160),
    openGraph: {
      title: `${apt.title} – Centaurus Apartments`,
      description: apt.description.slice(0, 160),
      images: coverImg ? [{ url: coverImg.url, width: 1200, height: 630, alt: apt.title }] : [],
      type: 'website',
    },
  };
}

export default async function ApartmentDetailPage({ params }: Props) {
  const [apartment, contact] = await Promise.all([
    getApartment(params.id),
    getContactInfo(),
  ]);

  if (!apartment) notFound();

  const slug = titleToSlug(apartment.title);

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <nav className="flex items-center gap-2 text-sm font-body text-stone-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-stone-900 transition-colors">Home</Link>
          <span className="text-stone-300">/</span>
          <Link href="/#apartments" className="hover:text-stone-900 transition-colors">Apartments</Link>
          <span className="text-stone-300">/</span>
          <span className="text-stone-900 truncate max-w-[200px]">{slug}</span>
        </nav>
      </div>

      {/* Image Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ImageGallery images={apartment.images} coverId={apartment.coverId} />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Left: Details */}
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-3 mb-4">
              <span className="px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-sm font-body">
                {apartment.type}
              </span>
              <span className="px-3 py-1 bg-gold-100 text-gold-500 rounded-full text-sm font-body">
                {apartment.view}
              </span>
            </div>

            <h1 className="font-display text-4xl md:text-5xl text-stone-900 mb-2 leading-tight">
              {apartment.title}
            </h1>

            <p className="font-body text-xs text-stone-400 mb-6">
              centaurus.com/apartments/{slug}
            </p>

            <div className="w-12 h-px bg-gold-400 mb-8" />

            <p className="font-body text-stone-600 leading-relaxed text-base whitespace-pre-wrap">
              {apartment.description}
            </p>

            {/* Features */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { icon: 'bed',     label: apartment.type },
                { icon: 'sun',     label: apartment.view },
                { icon: 'check',   label: 'Fully Furnished' },
                { icon: 'wifi',    label: 'High-Speed WiFi' },
                { icon: 'parking', label: 'Covered Parking' },
                { icon: 'pool',    label: 'Pool Access' },
              ].map((f) => (
                <FeatureItem key={f.label} icon={f.icon} label={f.label} />
              ))}
            </div>

            {/* Share Section */}
            <div className="mt-12 pt-8 border-t border-stone-100">
              <p className="font-body text-sm font-medium text-stone-700 mb-4">Share this apartment</p>
              <ShareButtons title={apartment.title} phone={contact.phone} />
            </div>

            {/* Book Now CTA — mobile only */}
            <div className="mt-8 lg:hidden">
              <a
                href={`https://wa.me/${contact.phone.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-gold-300 hover:bg-gold-400 text-stone-900 font-body font-medium py-4 rounded-2xl transition-all text-base shadow-sm hover:shadow-md"
              >
                Book Now
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right: Contact Card — full size on desktop */}
          <div className="lg:col-span-1 hidden lg:block">
            <ContactSection phone={contact.phone} email={contact.email} />
          </div>

        </div>
      </div>
    </div>
  );
}

/* ── Feature chip with proper SVG icons ── */
function FeatureItem({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center gap-3 p-4 bg-stone-50 rounded-xl border border-stone-100">
      <span className="text-gold-400 flex-shrink-0">
        <FeatureIcon name={icon} />
      </span>
      <span className="font-body text-sm text-stone-700">{label}</span>
    </div>
  );
}

function FeatureIcon({ name }: { name: string }) {
  const cls = 'w-5 h-5';
  if (name === 'bed') return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2 20v-6a2 2 0 012-2h16a2 2 0 012 2v6M2 14V9a2 2 0 012-2h1V5a1 1 0 011-1h4a1 1 0 011 1v2h4V5a1 1 0 011-1h4a1 1 0 011 1v2h1a2 2 0 012 2v5" />
    </svg>
  );
  if (name === 'sun') return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <circle cx="12" cy="12" r="4" />
      <path strokeLinecap="round" d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  );
  if (name === 'check') return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
  if (name === 'wifi') return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M1.5 8.5a14.25 14.25 0 0121 0M5 12.5a10.5 10.5 0 0114 0M8.5 16.5a6.75 6.75 0 017 0" />
      <circle cx="12" cy="20" r="1" fill="currentColor" />
    </svg>
  );
  if (name === 'parking') return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17V7h4a3 3 0 010 6H9" />
    </svg>
  );
  if (name === 'pool') return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2 12c1.5 0 1.5 2 3 2s1.5-2 3-2 1.5 2 3 2 1.5-2 3-2 1.5 2 3 2M2 17c1.5 0 1.5 2 3 2s1.5-2 3-2 1.5 2 3 2 1.5-2 3-2 1.5 2 3 2" />
      <circle cx="15" cy="3" r="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 5v4l-3 2" />
    </svg>
  );
  return (
    <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
