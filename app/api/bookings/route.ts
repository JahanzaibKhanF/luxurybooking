// app/api/bookings/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAuthenticated } from '@/lib/auth';

// POST /api/bookings — public, guest submits a booking request
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { apartmentId, apartmentName, guestName, guestPhone, guestEmail, adults, kids, checkInDate, checkInTime, checkOutDate, checkOutTime, message } = body;

    if (!apartmentId || !guestName || !guestPhone) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Basic length guards so nobody can send huge strings to the DB
    if (guestName.length > 100 || guestPhone.length > 30 || (message && message.length > 2000)) {
      return NextResponse.json({ error: 'Input too long' }, { status: 400 });
    }

    const booking = await prisma.bookingRequest.create({
      data: {
        apartmentId,
        apartmentName,
        guestName,
        guestPhone,
        guestEmail: guestEmail || null,
        adults: Number(adults) || 1,
        kids: Number(kids) || 0,
        checkInDate: checkInDate || null,
        checkInTime: checkInTime || null,
        checkOutDate: checkOutDate || null,
        checkOutTime: checkOutTime || null,
        message: message || null,
        status: 'new',
      },
    });

    return NextResponse.json({ ok: true, id: booking.id });
  } catch (err) {
    console.error('Booking creation error:', err);
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 });
  }
}

// GET /api/bookings — admin only
export async function GET() {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const bookings = await prisma.bookingRequest.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(bookings);
}

// PATCH /api/bookings — admin only, update status
export async function PATCH(req: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id, status } = await req.json();
  if (!id || !status) return NextResponse.json({ error: 'Missing id or status' }, { status: 400 });

  const updated = await prisma.bookingRequest.update({
    where: { id },
    data: { status },
  });

  return NextResponse.json(updated);
}

// DELETE /api/bookings — admin only
export async function DELETE(req: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await req.json();
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

  await prisma.bookingRequest.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
