// components/public/ImageGallery.tsx
'use client';
import { Building2 } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import type { ApartmentImage } from '@prisma/client';

interface Props {
  images: ApartmentImage[];
  coverId: string | null;
}

export default function ImageGallery({ images, coverId }: Props) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Sort: cover first
  const sorted = [
    ...images.filter((i) => i.id === coverId),
    ...images.filter((i) => i.id !== coverId),
  ];

  const openLightbox = useCallback((idx: number) => setLightboxIdx(idx), []);
  const closeLightbox = useCallback(() => setLightboxIdx(null), []);

  const goPrev = useCallback(() => {
    setLightboxIdx((i) => (i === null ? 0 : (i - 1 + sorted.length) % sorted.length));
  }, [sorted.length]);

  const goNext = useCallback(() => {
    setLightboxIdx((i) => (i === null ? 0 : (i + 1) % sorted.length));
  }, [sorted.length]);

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIdx === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxIdx, goPrev, goNext, closeLightbox]);

  // Prevent body scroll when lightbox open
  useEffect(() => {
    if (lightboxIdx !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [lightboxIdx]);

  if (sorted.length === 0) {
    return (
      <div className="h-80 bg-stone-100 rounded-2xl flex items-center justify-center text-stone-300">
        <Building2 className="w-12 h-12" />
      </div>
    );
  }

  const main = sorted[0];
  const thumbs = sorted.slice(1, 5);
  const remaining = sorted.length - 5;

  return (
    <>
      {/* ── Gallery Grid ── */}
      {sorted.length === 1 ? (
        <div
          className="relative h-[320px] md:h-[480px] rounded-2xl overflow-hidden cursor-pointer"
          onClick={() => openLightbox(0)}
        >
          <Image src={main.url} alt="Apartment" fill className="object-cover hover:brightness-95 transition" priority sizes="100vw" />
        </div>
      ) : (
        <div className="gallery-grid rounded-2xl overflow-hidden">
          {/* Main image */}
          <div className="main-image relative cursor-pointer" onClick={() => openLightbox(0)}>
            <Image src={main.url} alt="Main view" fill className="object-cover hover:brightness-95 transition" priority sizes="(max-width: 768px) 100vw, 60vw" />
          </div>

          {/* Thumbnails — hidden on mobile, shown on md+ */}
          {thumbs.map((img, i) => {
            const isLast = i === thumbs.length - 1 && remaining > 0;
            return (
              <div key={img.id} className="relative cursor-pointer hidden md:block" onClick={() => openLightbox(i + 1)}>
                <Image src={img.url} alt={`View ${i + 2}`} fill className="object-cover hover:brightness-95 transition" sizes="30vw" />
                {isLast && (
                  <div className="absolute inset-0 bg-black/55 flex flex-col items-center justify-center text-white gap-1">
                    <svg className="w-6 h-6 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <rect x="3" y="3" width="18" height="18" rx="2"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/>
                      <polyline points="21 15 16 10 5 21"/>
                    </svg>
                    <span className="font-body text-sm font-medium">+{remaining + 1} photos</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ── Thumbnail Strip below gallery ── */}
      {sorted.length > 1 && (
        <div className="flex gap-2 mt-3 overflow-x-auto pb-2 scrollbar-hide">
          {sorted.map((img, i) => (
            <button
              key={img.id}
              onClick={() => openLightbox(i)}
              className={`relative flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                i === 0 ? 'border-gold-400' : 'border-transparent hover:border-stone-300'
              }`}
            >
              <Image src={img.url} alt={`Thumb ${i + 1}`} fill className="object-cover" sizes="64px" />
            </button>
          ))}
        </div>
      )}

      {/* ── Lightbox ── */}
      {lightboxIdx !== null && (
        <div className="fixed inset-0 bg-black z-[9999] flex flex-col" style={{ touchAction: 'none' }}>
          {/* Top bar */}
          <div className="flex items-center justify-between px-4 py-3 flex-shrink-0 bg-black/80">
            <span className="font-body text-white/60 text-sm">
              {lightboxIdx + 1} / {sorted.length}
            </span>
            <button
              onClick={closeLightbox}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
              aria-label="Close"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Main image area */}
          <div className="flex-1 flex items-center justify-center relative min-h-0">
            {/* Prev */}
            <button
              onClick={goPrev}
              className="absolute left-2 md:left-6 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition"
              aria-label="Previous"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="relative w-full h-full mx-10 md:mx-20">
              <Image
                key={lightboxIdx}
                src={sorted[lightboxIdx].url}
                alt={`Image ${lightboxIdx + 1}`}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>

            {/* Next */}
            <button
              onClick={goNext}
              className="absolute right-2 md:right-6 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition"
              aria-label="Next"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Thumbnail strip at bottom — compact on mobile */}
          <div className="flex-shrink-0 px-4 py-3 bg-black/80">
            <div className="flex gap-2 justify-center overflow-x-auto pb-1">
              {sorted.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setLightboxIdx(i)}
                  className={`relative flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-lg overflow-hidden border-2 transition-all ${
                    i === lightboxIdx ? 'border-gold-400 opacity-100' : 'border-transparent opacity-40 hover:opacity-70'
                  }`}
                >
                  <Image src={img.url} alt="" fill className="object-cover" sizes="56px" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
