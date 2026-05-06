// components/public/ImageGallery.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { ApartmentImage } from '@prisma/client';

interface Props {
  images: ApartmentImage[];
  coverId: string | null;
}

export default function ImageGallery({ images, coverId }: Props) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  if (images.length === 0) {
    return (
      <div className="h-80 bg-stone-100 rounded-2xl flex items-center justify-center text-stone-300 text-5xl">
        🏠
      </div>
    );
  }

  const sorted = [
    ...images.filter((i) => i.id === coverId),
    ...images.filter((i) => i.id !== coverId),
  ];

  const main = sorted[0];
  const thumbnails = sorted.slice(1, 4);
  const remaining = images.length - 4;

  return (
    <>
      {/* Gallery grid */}
      <div className="gallery-grid rounded-2xl overflow-hidden">
        {/* Main image */}
        <div
          className="main-image relative cursor-pointer"
          onClick={() => setLightboxIdx(0)}
        >
          <Image
            src={main.url}
            alt="Main view"
            fill
            className="object-cover hover:brightness-95 transition"
            priority
            sizes="(max-width: 768px) 100vw, 60vw"
          />
        </div>

        {/* Thumbnails */}
        {thumbnails.map((img, i) => (
          <div
            key={img.id}
            className="relative cursor-pointer"
            onClick={() => setLightboxIdx(i + 1)}
          >
            <Image
              src={img.url}
              alt={`View ${i + 2}`}
              fill
              className="object-cover hover:brightness-95 transition"
              sizes="30vw"
            />
            {/* Show all photos button on last thumbnail */}
            {i === thumbnails.length - 1 && remaining > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); setLightboxIdx(i + 1); }}
                className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-body text-sm"
              >
                +{remaining + 1} photos
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            onClick={() => setLightboxIdx(null)}
            className="absolute top-4 right-4 text-white text-2xl w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
          >
            ✕
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setLightboxIdx((lightboxIdx - 1 + sorted.length) % sorted.length); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-2xl w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
          >
            ‹
          </button>
          <div
            className="relative w-full max-w-4xl h-[80vh] px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={sorted[lightboxIdx].url}
              alt={`Image ${lightboxIdx + 1}`}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); setLightboxIdx((lightboxIdx + 1) % sorted.length); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-2xl w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
          >
            ›
          </button>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 font-body text-sm">
            {lightboxIdx + 1} / {sorted.length}
          </p>
        </div>
      )}
    </>
  );
}
