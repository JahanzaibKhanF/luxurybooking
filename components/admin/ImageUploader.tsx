'use client';
// components/admin/ImageUploader.tsx

import { useState, useRef } from 'react';
import Image from 'next/image';
import toast from 'react-hot-toast';

export interface UploadedImage {
  url: string;
  publicId: string;
  /** id is set when the image already exists in DB */
  id?: string;
}

interface Props {
  images: UploadedImage[];
  onImagesChange: (images: UploadedImage[]) => void;
  coverId?: string;
  onCoverChange?: (id: string) => void;
  folder?: string;
  maxImages?: number;
}

// Silently delete a publicId from Cloudinary (fire-and-forget, errors swallowed)
async function deleteFromCloudinary(publicId: string) {
  try {
    await fetch('/api/upload', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ publicId }),
    });
  } catch {
    // silently ignore — worst case an orphaned image stays in Cloudinary
  }
}

export default function ImageUploader({
  images,
  onImagesChange,
  coverId,
  onCoverChange,
  folder = 'centaurus/apartments',
  maxImages = 10,
}: Props) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;

    const remaining = maxImages - images.length;
    const toUpload = Array.from(files).slice(0, remaining);

    if (toUpload.length === 0) {
      toast.error(`Maximum ${maxImages} images allowed`);
      return;
    }

    setUploading(true);
    const uploaded: UploadedImage[] = [];

    for (const file of toUpload) {
      try {
        const base64 = await fileToBase64(file);
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ base64, folder }),
        });
        if (!res.ok) throw new Error('Upload failed');
        const data = await res.json();
        uploaded.push({ url: data.url, publicId: data.publicId });
      } catch {
        toast.error(`Failed to upload ${file.name}`);
      }
    }

    const newImages = [...images, ...uploaded];
    onImagesChange(newImages);

    // Auto-set cover if none set
    if (!coverId && uploaded.length > 0 && onCoverChange) {
      onCoverChange(uploaded[0].publicId);
    }

    setUploading(false);
    toast.success(`${uploaded.length} image(s) uploaded`);
  }

  function removeImage(index: number) {
    const removed = images[index];
    const newImages = images.filter((_, i) => i !== index);
    onImagesChange(newImages);

    // Reset cover if removed image was cover
    if (coverId === removed.publicId && onCoverChange) {
      onCoverChange(newImages[0]?.publicId ?? '');
    }

    // If this image was freshly uploaded (no DB id), delete it from Cloudinary now
    // so it doesn't become an orphan if the form is never submitted
    if (!removed.id) {
      deleteFromCloudinary(removed.publicId);
    }
  }

  return (
    <div>
      {/* Upload zone */}
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
        className="border-2 border-dashed border-stone-200 rounded-xl p-8 text-center cursor-pointer hover:border-stone-400 hover:bg-stone-50 transition"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        {uploading ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-stone-300 border-t-stone-900 rounded-full animate-spin" />
            <p className="font-body text-sm text-stone-500">Uploading…</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl">📤</span>
            <p className="font-body text-sm text-stone-600">
              Drop images here or <span className="text-stone-900 underline underline-offset-4">browse</span>
            </p>
            <p className="font-body text-xs text-stone-400">
              JPG, PNG, WebP — up to {maxImages} images
            </p>
          </div>
        )}
      </div>

      {/* Previews */}
      {images.length > 0 && (
        <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 gap-3">
          {images.map((img, i) => {
            const isCover = coverId === img.publicId || (!coverId && i === 0);
            return (
              <div key={img.publicId + i} className="relative group">
                <div
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                    isCover ? 'border-gold-400' : 'border-transparent hover:border-stone-300'
                  }`}
                  onClick={() => onCoverChange?.(img.publicId)}
                >
                  <Image
                    src={img.url}
                    alt={`Image ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="150px"
                  />
                  {isCover && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gold-400/90 text-white text-center font-body text-[10px] py-0.5">
                      Cover
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                >
                  ✕
                </button>
              </div>
            );
          })}
        </div>
      )}

      {images.length > 0 && (
        <p className="font-body text-xs text-stone-400 mt-2">
          Click an image to set it as the cover photo
        </p>
      )}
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
