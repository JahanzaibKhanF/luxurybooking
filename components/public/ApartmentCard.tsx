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

export default function ApartmentCard({ apartment, index }: Props) {
  const cover =
    apartment.images.find((img) => img.id === apartment.coverId) ??
    apartment.images[0];

  const viewIcon = VIEW_ICONS[apartment.view] ?? '🌅';

  return (
    <Link
      href={`/apartments/${apartment.id}`}
      className="group block rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Image */}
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
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display text-xl text-stone-900 mb-2 leading-snug group-hover:text-stone-700 transition-colors">
          {apartment.title}
        </h3>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-body text-sm text-stone-500">
            <span>{viewIcon}</span>
            <span>{apartment.view}</span>
          </span>
          <span className="font-body text-sm text-stone-400 group-hover:text-stone-700 transition-colors flex items-center gap-1">
            View details
            <svg className="w-3.5 h-3.5 translate-x-0 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>

      {/* Bottom gold line on hover */}
      <div className="h-0.5 bg-gradient-to-r from-gold-400 to-gold-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </Link>
  );
}
