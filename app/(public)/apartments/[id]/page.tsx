// app/(public)/apartments/[id]/page.tsx
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import ContactSection from '@/components/public/ContactSection';
import ImageGallery from '@/components/public/ImageGallery';

interface Props {
  params: { id: string };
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
  return {
    title: `${apt.title} – Centaurus Apartments`,
    description: apt.description.slice(0, 160),
  };
}

export default async function ApartmentDetailPage({ params }: Props) {
  const [apartment, contact] = await Promise.all([
    getApartment(params.id),
    getContactInfo(),
  ]);

  if (!apartment) notFound();

  const coverImage =
    apartment.images.find((img) => img.id === apartment.coverId) ??
    apartment.images[0];

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <nav className="flex items-center gap-2 text-sm font-body text-stone-500">
          <Link href="/" className="hover:text-stone-900 transition-colors">Home</Link>
          <span>/</span>
          <span className="text-stone-900">{apartment.title}</span>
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

            <h1 className="font-display text-4xl md:text-5xl text-stone-900 mb-6 leading-tight">
              {apartment.title}
            </h1>

            <div className="w-12 h-px bg-gold-400 mb-8" />

            <div className="prose prose-stone max-w-none">
              <p className="font-body text-stone-600 leading-relaxed text-base whitespace-pre-wrap">
                {apartment.description}
              </p>
            </div>

            {/* Features placeholder */}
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
          </div>

          {/* Right: Contact Card */}
          <div className="lg:col-span-1">
            <ContactSection phone={contact.phone} email={contact.email} />
          </div>
        </div>
      </div>
    </div>
  );
}
