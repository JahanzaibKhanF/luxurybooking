// components/public/ApartmentCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import type { Apartment, ApartmentImage } from '@prisma/client';

interface Props {
  apartment: Apartment & { images: ApartmentImage[] };
  index: number;
}

const VIEW_ICONS: Record<string, string> = {
  'Margalla View': '🏔️',
  'City View': '🏙️',
  'Garden View': '🌿',
  'Pool View': '🏊',
};

// Convert title to a readable slug for display (URL stays as id)
function titleToSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export default function ApartmentCard({ apartment, index }: Props) {
  const cover =
    apartment.images.find((img) => img.id === apartment.coverId) ??
    apartment.images[0];

  const viewIcon = VIEW_ICONS[apartment.view] ?? '🌅';
  const href = `/apartments/${apartment.id}`;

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
            <div className="w-full h-full flex items-center justify-center text-stone-300 text-4xl">
              🏠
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
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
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

        {/* Pretty URL slug shown as hint */}
        <p className="font-body text-xs text-stone-400 mb-3 truncate">
          /apartments/{titleToSlug(apartment.title)}
        </p>

        <div className="flex items-center gap-1.5 font-body text-sm text-stone-500 mb-5">
          <span>{viewIcon}</span>
          <span>{apartment.view}</span>
        </div>

        {/* Book Now button */}
        <div className="mt-auto">
          <Link
            href={href}
            className="w-full flex items-center justify-center gap-2 bg-gold-300 hover:bg-gold-400 text-stone-900 font-body font-medium text-sm py-3 rounded-xl transition-all duration-200 hover:shadow-md"
          >
            Book Now
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Bottom gold line on hover */}
      <div className="h-0.5 bg-gradient-to-r from-gold-400 to-gold-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </div>
  );
}
