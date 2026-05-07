// app/api/upload/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { uploadImage, deleteImage } from '@/lib/cloudinary';
import { isAuthenticated } from '@/lib/auth';

export async function POST(req: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { base64, folder = 'centaurus/apartments' } = body;

  if (!base64) {
    return NextResponse.json({ error: 'No image data provided' }, { status: 400 });
  }

  try {
    const result = await uploadImage(base64, folder);
    return NextResponse.json(result); // { url, publicId }
  } catch (err) {
    console.error('Upload error:', err);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}

// DELETE /api/upload  — called by the client to clean up orphaned Cloudinary images
// Body: { publicId: string }
export async function DELETE(req: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { publicId } = body;

  if (!publicId) {
    return NextResponse.json({ error: 'No publicId provided' }, { status: 400 });
  }

  try {
    await deleteImage(publicId);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Delete error:', err);
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 });
  }
}
