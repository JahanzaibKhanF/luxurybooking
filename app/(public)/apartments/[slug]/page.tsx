// app/(public)/apartments/[slug]/page.tsx
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import ContactSection from '@/components/public/ContactSection';
import ImageGallery from '@/components/public/ImageGallery';
import ShareButtons from '@/components/public/ShareButtons';
import BookingButton from '@/components/public/BookingButton';
import {
  BedDouble, Sun, CheckCircle, Wifi, ParkingSquare, Waves,
} from 'lucide-react';

interface Props {
  params: { slug: string };
}

// These are internal helpers only — NOT exported (Next.js forbids extra exports from page files)
function titleToSlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
}

function buildApartmentHref(id: string, title: string) {
  return `/apartments/${id}-${titleToSlug(title)}`;
}

function extractIdFromSlug(slug: string): string {
  const match = slug.match(/^(c[a-z0-9]{24})/);
  if (match) return match[1];
  return slug;
}

function isBareCuid(slug: string): boolean {
  return /^c[a-z0-9]{24}$/.test(slug);
}

async function getApartment(slug: string) {
  const id = extractIdFromSlug(slug);
  return prisma.apartment.findUnique({ where: { id }, include: { images: true } });
}

async function getContactAndTerms() {
  const [phone, email, terms] = await Promise.all([
    prisma.setting.findUnique({ where: { key: 'contact_phone' } }),
    prisma.setting.findUnique({ where: { key: 'contact_email' } }),
    prisma.setting.findUnique({ where: { key: 'terms_and_conditions' } }),
  ]);
  return {
    phone: phone?.value ?? '+92 300 0000000',
    email: email?.value ?? 'info@centaurusapartments.com',
    terms: terms?.value ?? '',
  };
}

export async function generateMetadata({ params }: Props) {
  const apt = await getApartment(params.slug);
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

function formatPrice(price: number | null | undefined) {
  if (!price) return null;
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(price);
}

export default async function ApartmentDetailPage({ params }: Props) {
  const [apartment, contact] = await Promise.all([
    getApartment(params.slug),
    getContactAndTerms(),
  ]);

  if (!apartment) notFound();

  // Redirect old bare-cuid URLs to the clean slug URL
  if (isBareCuid(params.slug)) {
    redirect(buildApartmentHref(apartment.id, apartment.title));
  }

  const slug = titleToSlug(apartment.title);
  const formattedPrice = formatPrice((apartment as any).price);

  return (
    <div className="min-h-screen">
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Link
          href="/#apartments"
          className="inline-flex items-center gap-2 font-body text-sm text-stone-500 hover:text-stone-900 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Apartments
        </Link>
      </div>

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
              <span className="px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-sm font-body">{apartment.type}</span>
              <span className="px-3 py-1 bg-gold-100 text-gold-500 rounded-full text-sm font-body">{apartment.view}</span>
              {formattedPrice && (
                <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-body font-medium">
                  {formattedPrice} / night
                </span>
              )}
            </div>

            <h1 className="font-display text-4xl md:text-5xl text-stone-900 mb-6 leading-tight">{apartment.title}</h1>
            <div className="w-12 h-px bg-gold-400 mb-8" />
            <p className="font-body text-stone-600 leading-relaxed text-base whitespace-pre-wrap">{apartment.description}</p>

            {/* Features */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { icon: <BedDouble className="w-5 h-5" />, label: apartment.type },
                { icon: <Sun className="w-5 h-5" />, label: apartment.view },
                { icon: <CheckCircle className="w-5 h-5" />, label: 'Fully Furnished' },
                { icon: <Wifi className="w-5 h-5" />, label: 'High-Speed WiFi' },
                { icon: <ParkingSquare className="w-5 h-5" />, label: 'Covered Parking' },
                { icon: <Waves className="w-5 h-5" />, label: 'Pool Access' },
              ].map((f) => (
                <div key={f.label} className="flex items-center gap-3 p-4 bg-stone-50 rounded-xl border border-stone-100">
                  <span className="text-gold-400 flex-shrink-0">{f.icon}</span>
                  <span className="font-body text-sm text-stone-700">{f.label}</span>
                </div>
              ))}
            </div>

            {/* Share */}
            <div className="mt-12 pt-8 border-t border-stone-100">
              <p className="font-body text-sm font-medium text-stone-700 mb-4">Share this apartment</p>
              <ShareButtons title={apartment.title} phone={contact.phone} />
            </div>

            {/* Book Now — mobile */}
            <div className="mt-8 lg:hidden">
              <BookingButton
                apartmentId={apartment.id}
                apartmentTitle={apartment.title}
                terms={contact.terms}
              />
            </div>
          </div>

          {/* Right: Contact + Book Now — desktop */}
          <div className="lg:col-span-1 hidden lg:flex lg:flex-col gap-4">
            <BookingButton
              apartmentId={apartment.id}
              apartmentTitle={apartment.title}
              terms={contact.terms}
            />
            <ContactSection phone={contact.phone} email={contact.email} />
          </div>

        </div>
      </div>
    </div>
  );
}
