// app/api/apartments/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAuthenticated } from '@/lib/auth';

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
  const { title, description, type, view, images, coverPublicId } = body;

  if (!title || !description || !type || !view) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  // Create apartment with images
  const apartment = await prisma.apartment.create({
    data: {
      title,
      description,
      type,
      view,
      coverId: null, // set after we know image IDs
      images: {
        create: (images ?? []).map((img: { url: string; publicId: string }) => ({
          url: img.url,
          publicId: img.publicId,
        })),
      },
    },
    include: { images: true },
  });

  // Resolve coverId from publicId (or default to first image)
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

  return NextResponse.json(apartment, { status: 201 });
}
