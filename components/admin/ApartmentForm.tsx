// components/admin/ApartmentForm.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import ImageUploader, { UploadedImage } from './ImageUploader';
import type { Apartment, ApartmentImage } from '@prisma/client';

const TYPES = [
  'Studio',
  '1 Bedroom',
  '1.5 Bedroom',
  '2 Bedroom',
  '2.5 Bedroom',
  '3 Bedroom',
  '3.5 Bedroom',
  '4 Bedroom',
  'Duplex',
  'Duplex 2 Bedroom',
  'Duplex 3 Bedroom',
  'Duplex 4 Bedroom',
  'Penthouse',
  'Penthouse Duplex',
];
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
    price:       apartment?.price ? String(apartment.price) : '',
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!form.title.trim()) { toast.error('Title is required'); return; }
    if (!form.description.trim()) { toast.error('Description is required'); return; }
    if (images.length === 0) { toast.error('Please upload at least one image'); return; }

    // Validate price if provided
    if (form.price && isNaN(parseInt(form.price, 10))) {
      toast.error('Price must be a valid number');
      return;
    }

    setLoading(true);

    try {
      // For edit: separate existing vs new images
      const existingIds     = new Set(existingImages.map((i) => i.publicId));
      const newImages       = images.filter((i) => !existingIds.has(i.publicId));
      const keptPublicIds   = new Set(images.map((i) => i.publicId));
      const removeImageIds  = existingImages
        .filter((i) => !keptPublicIds.has(i.publicId))
        .map((i) => i.id!);

      // Find coverId by matching publicId to image id
      const coverImageId = images.find((i) => i.publicId === coverId)?.id
        ?? apartment?.images.find((i) => i.publicId === coverId)?.id
        ?? null;

      const payload =
        mode === 'create'
          ? {
              ...form,
              price: form.price ? parseInt(form.price, 10) : null,
              images: images.map((i) => ({ url: i.url, publicId: i.publicId })),
              coverPublicId: coverId || images[0]?.publicId || null,
            }
          : {
              ...form,
              price: form.price ? parseInt(form.price, 10) : null,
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
      router.push('/admin/apartments');
      router.refresh();
    } catch (err: any) {
      toast.error(err.message ?? 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  function field(key: keyof typeof form, label: string) {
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
        {field('title', 'Title')}
        {field('description', 'Description')}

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

        {/* Price field */}
        <div>
          <label className="block font-body text-sm text-stone-700 mb-2">
            Price (PKR / month)
            <span className="text-stone-400 font-normal ml-1">— leave blank to show "Price on request"</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-body text-stone-500 text-sm">PKR</span>
            <input
              type="number"
              min="0"
              step="1000"
              value={form.price}
              onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
              placeholder="e.g. 150000"
              className="w-full border border-stone-200 rounded-xl pl-14 pr-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
            />
          </div>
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
