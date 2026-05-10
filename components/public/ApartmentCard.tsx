// components/public/ApartmentCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import type { Apartment, ApartmentImage } from '@prisma/client';
import { Mountain, Building2, Trees, Waves, Sunset, ChevronRight, Images } from 'lucide-react';

interface Props {
  apartment: Apartment & { images: ApartmentImage[] };
  index: number;
}

const VIEW_ICONS: Record<string, React.ReactNode> = {
  'Margalla View': <Mountain className="w-4 h-4" />,
  'City View': <Building2 className="w-4 h-4" />,
  'Garden View': <Trees className="w-4 h-4" />,
  'Pool View': <Waves className="w-4 h-4" />,
};

function titleToSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function buildHref(id: string, title: string) {
  return `/apartments/${id}-${titleToSlug(title)}`;
}

function formatPrice(price: number | null) {
  if (!price) return null;
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(price);
}

export default function ApartmentCard({ apartment, index }: Props) {
  const cover =
    apartment.images.find((img) => img.id === apartment.coverId) ??
    apartment.images[0];

  const viewIcon = VIEW_ICONS[apartment.view] ?? <Sunset className="w-4 h-4" />;
  const href = buildHref(apartment.id, apartment.title);
  const formattedPrice = formatPrice(apartment.price);

  return (
    <div
      className="group block rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 flex flex-col"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Image */}
      <Link href={href} className="block">
        <div className="relative h-64 overflow-hidden bg-stone-100">
          {cover ? (
            <Image
              src={cover.url}
              alt={apartment.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-stone-300">
              <Building2 className="w-12 h-12" />
            </div>
          )}
          {/* Badge */}
          <div className="absolute top-4 left-4">
            <span className="bg-white/90 backdrop-blur-sm font-body text-xs text-stone-700 px-3 py-1.5 rounded-full shadow-sm">
              {apartment.type}
            </span>
          </div>
          {/* Image count badge */}
          {apartment.images.length > 1 && (
            <div className="absolute top-4 right-4">
              <span className="bg-black/50 backdrop-blur-sm font-body text-xs text-white px-2.5 py-1.5 rounded-full flex items-center gap-1">
                <Images className="w-3 h-3" />
                {apartment.images.length}
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <Link href={href}>
          <h3 className="font-display text-xl text-stone-900 mb-1 leading-snug group-hover:text-stone-700 transition-colors">
            {apartment.title}
          </h3>
        </Link>

        <div className="flex items-center gap-1.5 font-body text-sm text-stone-500 mb-3">
          <span className="text-stone-400">{viewIcon}</span>
          <span>{apartment.view}</span>
        </div>

        {/* Price */}
        {formattedPrice ? (
          <p className="font-body text-sm font-semibold text-emerald-700 mb-4">
            {formattedPrice} <span className="font-normal text-stone-400">/ month</span>
          </p>
        ) : (
          <p className="font-body text-xs text-stone-400 mb-4">Price on request</p>
        )}

        {/* Book Now button */}
        <div className="mt-auto">
          <Link
            href={href}
            className="w-full flex items-center justify-center gap-2 bg-gold-300 hover:bg-gold-400 text-stone-900 font-body font-medium text-sm py-3 rounded-xl transition-all duration-200 hover:shadow-md"
          >
            Book Now
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Bottom gold line on hover */}
      <div className="h-0.5 bg-gradient-to-r from-gold-400 to-gold-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </div>
  );
}
