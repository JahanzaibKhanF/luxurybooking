'use client';
// components/admin/SettingsForm.tsx

import { useState } from 'react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { ImagePlus, X as XIcon } from 'lucide-react';

interface HeroImage {
  url: string;
  publicId: string;
}

interface Props {
  heroImages: HeroImage[];
  phone: string;
  email: string;
  terms: string;
  homeHeading: string;
  homeSubtext: string;
  homeBadge: string;
}

async function deleteFromCloudinary(publicId: string) {
  try {
    await fetch('/api/upload', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ publicId }),
    });
  } catch {
    // silently ignore
  }
}

export default function SettingsForm({
  heroImages: initial,
  phone: initPhone,
  email: initEmail,
  terms: initTerms,
  homeHeading: initHeading,
  homeSubtext: initSubtext,
  homeBadge: initBadge,
}: Props) {
  const [heroImages, setHeroImages] = useState<HeroImage[]>(initial);
  const [phone, setPhone]           = useState(initPhone);
  const [email, setEmail]           = useState(initEmail);
  const [terms, setTerms]           = useState(initTerms);
  const [homeHeading, setHomeHeading] = useState(initHeading);
  const [homeSubtext, setHomeSubtext] = useState(initSubtext);
  const [homeBadge, setHomeBadge]     = useState(initBadge);
  const [uploading, setUploading]   = useState(false);
  const [saving, setSaving]         = useState(false);

  async function handleHeroUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;
    setUploading(true);

    const uploaded: HeroImage[] = [];
    for (const file of Array.from(files)) {
      try {
        const base64 = await fileToBase64(file);
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ base64, folder: 'centaurus/hero' }),
        });
        const data = await res.json();
        uploaded.push({ url: data.url, publicId: data.publicId });
      } catch {
        toast.error(`Failed to upload ${file.name}`);
      }
    }

    setHeroImages((prev) => [...prev, ...uploaded]);
    setUploading(false);
    if (uploaded.length) toast.success(`${uploaded.length} hero image(s) uploaded`);
    e.target.value = '';
  }

  function removeHeroImage(publicId: string) {
    setHeroImages((prev) => prev.filter((i) => i.publicId !== publicId));
    deleteFromCloudinary(publicId);
  }

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hero: heroImages,
          contact_phone: phone,
          contact_email: email,
          terms_and_conditions: terms,
          home_heading: homeHeading,
          home_subtext: homeSubtext,
          home_badge: homeBadge,
        }),
      });
      if (!res.ok) throw new Error();
      toast.success('Settings saved!');
    } catch {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">

      {/* ── Homepage Text ── */}
      <div className="bg-white rounded-2xl p-6 border border-stone-100">
        <h2 className="font-body font-medium text-stone-900 text-sm uppercase tracking-wider mb-1">
          Homepage Text
        </h2>
        <p className="font-body text-stone-400 text-sm mb-5">
          Controls the heading, description, and label shown in the apartments section on the home page.
        </p>

        <div className="flex flex-col gap-4">
          <div>
            <label className="block font-body text-sm text-stone-700 mb-2">
              Section Heading
            </label>
            <input
              type="text"
              value={homeHeading}
              onChange={(e) => setHomeHeading(e.target.value)}
              className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
              placeholder="Centaurus Luxury Living"
            />
            <p className="font-body text-xs text-stone-400 mt-1">
              The large heading above the apartment cards.
            </p>
          </div>

          <div>
            <label className="block font-body text-sm text-stone-700 mb-2">
              Section Description
            </label>
            <textarea
              value={homeSubtext}
              onChange={(e) => setHomeSubtext(e.target.value)}
              rows={3}
              className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 transition resize-y"
              placeholder="Each apartment at Centaurus has been thoughtfully appointed…"
            />
            <p className="font-body text-xs text-stone-400 mt-1">
              The paragraph below the heading.
            </p>
          </div>

          <div>
            <label className="block font-body text-sm text-stone-700 mb-2">
              Collection Label
            </label>
            <input
              type="text"
              value={homeBadge}
              onChange={(e) => setHomeBadge(e.target.value)}
              className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
              placeholder="Our Collection"
            />
            <p className="font-body text-xs text-stone-400 mt-1">
              The small gold uppercase label shown below the description (e.g. "Our Collection").
            </p>
          </div>
        </div>
      </div>

      {/* ── Hero Images ── */}
      <div className="bg-white rounded-2xl p-6 border border-stone-100">
        <h2 className="font-body font-medium text-stone-900 text-sm uppercase tracking-wider mb-4">
          Hero Slider Images
        </h2>
        <p className="font-body text-stone-400 text-sm mb-5">
          These images appear in the homepage hero slider. Ideal size: 1920×1080px.
        </p>

        <label className="flex items-center gap-3 border-2 border-dashed border-stone-200 rounded-xl p-5 cursor-pointer hover:border-stone-400 hover:bg-stone-50 transition mb-4">
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleHeroUpload}
            disabled={uploading}
          />
          <ImagePlus className="w-5 h-5 text-stone-400" />
          <span className="font-body text-sm text-stone-600">
            {uploading ? 'Uploading…' : 'Upload hero images'}
          </span>
        </label>

        {heroImages.length === 0 ? (
          <p className="font-body text-stone-400 text-sm text-center py-4">
            No hero images yet. Upload some above.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {heroImages.map((img) => (
              <div key={img.publicId} className="relative group aspect-video rounded-lg overflow-hidden bg-stone-100">
                <Image src={img.url} alt="Hero" fill className="object-cover" sizes="250px" />
                <button
                  type="button"
                  onClick={() => removeHeroImage(img.publicId)}
                  className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                >
                  <XIcon className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Contact Info ── */}
      <div className="bg-white rounded-2xl p-6 border border-stone-100">
        <h2 className="font-body font-medium text-stone-900 text-sm uppercase tracking-wider mb-4">
          Contact Information
        </h2>

        <div className="flex flex-col gap-4">
          <div>
            <label className="block font-body text-sm text-stone-700 mb-2">Phone Number</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
              placeholder="+92 300 0000000"
            />
          </div>
          <div>
            <label className="block font-body text-sm text-stone-700 mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900 transition"
              placeholder="info@centaurusapartments.com"
            />
          </div>
        </div>
      </div>

      {/* ── Terms & Conditions ── */}
      <div className="bg-white rounded-2xl p-6 border border-stone-100">
        <h2 className="font-body font-medium text-stone-900 text-sm uppercase tracking-wider mb-1">
          Terms &amp; Conditions
        </h2>
        <p className="font-body text-stone-400 text-sm mb-4">
          Shown to guests when they make a booking request.
        </p>
        <textarea
          value={terms}
          onChange={(e) => setTerms(e.target.value)}
          rows={10}
          className="w-full border border-stone-200 rounded-xl px-4 py-3 font-body text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-stone-900 transition resize-y"
          placeholder={'1. Check-in is from 2:00 PM and check-out by 12:00 PM.\n2. Guests are responsible for any damages to the property.'}
        />
      </div>

      {/* ── Save ── */}
      <div>
        <button
          onClick={handleSave}
          disabled={saving || uploading}
          className="bg-stone-900 text-white font-body px-8 py-3 rounded-xl hover:bg-stone-800 transition disabled:opacity-50"
        >
          {saving ? 'Saving…' : 'Save Settings'}
        </button>
      </div>
    </div>
  );
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
