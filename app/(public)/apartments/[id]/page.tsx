// app/(public)/apartments/[id]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import ContactSection from '@/components/public/ContactSection';
import ImageGallery from '@/components/public/ImageGallery';

interface Props {
  params: { id: string };
}

// Convert title to readable slug for display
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

            {/* Pretty URL hint */}
            <p className="font-body text-xs text-stone-400 mb-6">
              centaurus.com/apartments/{slug}
            </p>

            <div className="w-12 h-px bg-gold-400 mb-8" />

            <div className="prose prose-stone max-w-none">
              <p className="font-body text-stone-600 leading-relaxed text-base whitespace-pre-wrap">
                {apartment.description}
              </p>
            </div>

            {/* Features */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { icon: '🛏️', label: apartment.type },
                { icon: '🌅', label: apartment.view },
                { icon: '✅', label: 'Fully Furnished' },
                { icon: '📶', label: 'High-Speed WiFi' },
                { icon: '🅿️', label: 'Covered Parking' },
                { icon: '🏊', label: 'Pool Access' },
              ].map((f) => (
                <div
                  key={f.label}
                  className="flex items-center gap-3 p-4 bg-stone-50 rounded-xl border border-stone-100"
                >
                  <span className="text-xl">{f.icon}</span>
                  <span className="font-body text-sm text-stone-700">{f.label}</span>
                </div>
              ))}
            </div>

            {/* Book Now CTA — mobile */}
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

          {/* Right: Contact Card */}
          <div className="lg:col-span-1 hidden lg:block">
            <ContactSection phone={contact.phone} email={contact.email} />
          </div>
        </div>
      </div>
    </div>
  );
}
