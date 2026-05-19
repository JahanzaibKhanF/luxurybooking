// components/admin/ApartmentForm.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import ImageUploader, { UploadedImage } from './ImageUploader';
import type { Apartment, ApartmentImage } from '@prisma/client';

const TYPES = ['Studio', '1 Bedroom', '1 Bedroom + Study', '2 Bedroom', '2 Bedroom + Study', '3 Bedroom', 'Penthouse'];
const VIEWS = ['Margalla View', 'City View', 'Garden View', 'Pool View', 'Dual View'];

interface Props {
  mode: 'create' | 'edit';
  apartment?: Apartment & { images: ApartmentImage[] };
}

export default function ApartmentForm({ mode, apartment }: Props) {
  const router = useRouter();

  const [form, setForm] = useState({
    title:       apartment?.title ?? '',
    description: apartment?.description ?? '',
    type:        apartment?.type ?? TYPES[1],
    view:        apartment?.view ?? VIEWS[0],
    price:       (apartment as any)?.price?.toString() ?? '',
  });

  const existingImages: UploadedImage[] = (apartment?.images ?? []).map((img) => ({
    id:       img.id,
    url:      img.url,
    publicId: img.publicId,
  }));

  const [images, setImages]   = useState<UploadedImage[]>(existingImages);
  const [coverId, setCoverId] = useState<string>(
    apartment?.coverId
      ? (apartment.images.find((i) => i.id === apartment.coverId)?.publicId ?? existingImages[0]?.publicId ?? '')
      : (existingImages[0]?.publicId ?? '')
  );
  const [loading, setLoading] = useState(false);

  // Track uploaded-but-not-yet-saved images so we can delete them from
  // Cloudinary if the user leaves without submitting (refresh, navigate away, cancel).
  const unsavedPublicIds = useRef<Set<string>>(new Set());

  // Keep the ref in sync whenever images state changes
  useEffect(() => {
    const existingPublicIds = new Set(existingImages.map((i) => i.publicId));
    unsavedPublicIds.current = new Set(
      images
        .filter((img) => !existingPublicIds.has(img.publicId) && !img.id)
        .map((img) => img.publicId)
    );
  }, [images]);

  // On unmount (navigate away, cancel), delete unsaved images from Cloudinary
  useEffect(() => {
    return () => {
      unsavedPublicIds.current.forEach((publicId) => {
        // keepalive: true lets the request survive even if the tab is closing
        fetch('/api/upload', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ publicId }),
          keepalive: true,
        }).catch(() => {/* silently ignore */});
      });
    };
  }, []);

  // Warn user before closing tab / refreshing if there are unsaved uploaded images
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (unsavedPublicIds.current.size === 0) return;
      e.preventDefault();
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!form.title.trim()) { toast.error('Title is required'); return; }
    if (!form.description.trim()) { toast.error('Description is required'); return; }
    if (images.length === 0) { toast.error('Please upload at least one image'); return; }

    setLoading(true);

    try {
      const existingIds     = new Set(existingImages.map((i) => i.publicId));
      const newImages       = images.filter((i) => !existingIds.has(i.publicId));
      const keptPublicIds   = new Set(images.map((i) => i.publicId));
      const removeImageIds  = existingImages
        .filter((i) => !keptPublicIds.has(i.publicId))
        .map((i) => i.id!);

      const coverImageId = images.find((i) => i.publicId === coverId)?.id
        ?? apartment?.images.find((i) => i.publicId === coverId)?.id
        ?? null;

      const priceValue = form.price.trim() ? parseInt(form.price.trim(), 10) : null;

      const payload =
        mode === 'create'
          ? {
              title: form.title,
              description: form.description,
              type: form.type,
              view: form.view,
              price: priceValue,
              images: images.map((i) => ({ url: i.url, publicId: i.publicId })),
              coverPublicId: coverId || images[0]?.publicId || null,
            }
          : {
              title: form.title,
              description: form.description,
              type: form.type,
              view: form.view,
              price: priceValue,
              coverId: coverImageId,
              newImages: newImages.map((i) => ({ url: i.url, publicId: i.publicId })),
              removeImageIds,
            };

      const url    = mode === 'create' ? '/api/apartments' : `/api/apartments/${apartment!.id}`;
      const method = mode === 'create' ? 'POST' : 'PUT';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? 'Failed');
      }

      toast.success(mode === 'create' ? 'Apartment created!' : 'Apartment updated!');
      // All images are now saved — clear the unsaved tracker so the
      // unmount cleanup doesn't accidentally delete them from Cloudinary.
      unsavedPublicIds.current.clear();
      router.push('/admin/apartments');
      router.refresh();
    } catch (err: any) {
      toast.error(err.message ?? 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  function textField(key: keyof typeof form, label: string) {
    return (
      <div>
        <label className="block font-body text-sm text-stone-700 mb-2">{label}</label>
        {key === 'description' ? (
          <textarea
            value={form[key]}
            onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
            rows={5}
            className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition resize-none"
          />
        ) : (
          <input
            type="text"
            value={form[key]}
            onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
            className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
          />
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="bg-white rounded-2xl p-6 border border-stone-100 flex flex-col gap-5">
        <h2 className="font-body font-medium text-stone-900 text-sm uppercase tracking-wider">
          Basic Information
        </h2>
        {textField('title', 'Title')}
        {textField('description', 'Description')}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-body text-sm text-stone-700 mb-2">Type</label>
            <select
              value={form.type}
              onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
              className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
            >
              {TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block font-body text-sm text-stone-700 mb-2">View</label>
            <select
              value={form.view}
              onChange={(e) => setForm((f) => ({ ...f, view: e.target.value }))}
              className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
            >
              {VIEWS.map((v) => <option key={v}>{v}</option>)}
            </select>
          </div>
        </div>

        {/* Price */}
        <div>
          <label className="block font-body text-sm text-stone-700 mb-2">
            Night Price (PKR) <span className="text-stone-400 font-normal">— optional</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-body text-stone-400 text-sm">₨</span>
            <input
              type="number"
              min="0"
              step="1000"
              value={form.price}
              onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
              placeholder="e.g. 150000"
              className="w-full border border-stone-200 rounded-xl pl-8 pr-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
            />
          </div>
          <p className="font-body text-xs text-stone-400 mt-1">Leave blank to hide price from listing</p>
        </div>
      </div>

      {/* Images */}
      <div className="bg-white rounded-2xl p-6 border border-stone-100 flex flex-col gap-4">
        <h2 className="font-body font-medium text-stone-900 text-sm uppercase tracking-wider">
          Images
        </h2>
        <ImageUploader
          images={images}
          onImagesChange={setImages}
          coverId={coverId}
          onCoverChange={setCoverId}
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={loading}
          className="bg-stone-900 text-white font-body px-8 py-3 rounded-xl hover:bg-stone-800 transition disabled:opacity-50"
        >
          {loading ? 'Saving…' : mode === 'create' ? 'Create Apartment' : 'Save Changes'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="font-body text-stone-500 hover:text-stone-900 transition text-sm"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
