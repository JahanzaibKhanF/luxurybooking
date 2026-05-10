// app/api/apartments/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAuthenticated } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function GET() {
  const apartments = await prisma.apartment.findMany({
    orderBy: { createdAt: 'desc' },
    include: { images: true },
  });
  return NextResponse.json(apartments);
}

export async function POST(req: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { title, description, type, view, price, images, coverPublicId } = body;

  if (!title || !description || !type || !view) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const apartment = await prisma.apartment.create({
    data: {
      title,
      description,
      type,
      view,
      price: price ?? null,
      coverId: null,
      images: {
        create: (images ?? []).map((img: { url: string; publicId: string }) => ({
          url: img.url,
          publicId: img.publicId,
        })),
      },
    },
    include: { images: true },
  });

  const coverImg = coverPublicId
    ? apartment.images.find((i) => i.publicId === coverPublicId)
    : apartment.images[0];

  if (coverImg) {
    await prisma.apartment.update({
      where: { id: apartment.id },
      data: { coverId: coverImg.id },
    });
    apartment.coverId = coverImg.id;
  }

  revalidatePath('/');
  revalidatePath('/apartments');

  return NextResponse.json(apartment, { status: 201 });
}
