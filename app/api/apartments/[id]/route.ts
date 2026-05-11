// app/api/apartments/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAuthenticated } from '@/lib/auth';
import { deleteImage } from '@/lib/cloudinary';
import { revalidatePath } from 'next/cache';

interface Params { params: { id: string } }

export async function GET(_: NextRequest, { params }: Params) {
  const apartment = await prisma.apartment.findUnique({
    where: { id: params.id },
    include: { images: true },
  });
  if (!apartment) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(apartment);
}

export async function PUT(req: NextRequest, { params }: Params) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { title, description, type, view, price, coverId, newImages, removeImageIds } = body;

  if (removeImageIds?.length) {
    const toRemove = await prisma.apartmentImage.findMany({
      where: { id: { in: removeImageIds } },
    });
    await Promise.all(toRemove.map((img) => deleteImage(img.publicId).catch(() => {})));
    await prisma.apartmentImage.deleteMany({ where: { id: { in: removeImageIds } } });
  }

  const apartment = await prisma.apartment.update({
    where: { id: params.id },
    data: {
      title,
      description,
      type,
      view,
      price: price ?? null,
      coverId: coverId ?? null,
      images: newImages?.length
        ? {
            create: newImages.map((img: { url: string; publicId: string }) => ({
              url: img.url,
              publicId: img.publicId,
            })),
          }
        : undefined,
    },
    include: { images: true },
  });

  revalidatePath('/');
  // FIX: revalidate all apartment detail pages (was using wrong path before)
  revalidatePath('/apartments/[slug]', 'page');

  return NextResponse.json(apartment);
}

export async function DELETE(_: NextRequest, { params }: Params) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const images = await prisma.apartmentImage.findMany({
    where: { apartmentId: params.id },
  });
  await Promise.all(images.map((img) => deleteImage(img.publicId).catch(() => {})));

  await prisma.apartment.delete({ where: { id: params.id } });

  revalidatePath('/');
  // FIX: revalidate all apartment detail pages
  revalidatePath('/apartments/[slug]', 'page');

  return NextResponse.json({ ok: true });
}
