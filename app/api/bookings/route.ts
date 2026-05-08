// app/api/bookings/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const SESSION_COOKIE = 'admin_session';
const SESSION_VALUE  = 'authenticated';

function isAuthed(req: NextRequest): boolean {
  const cookieHeader = req.headers.get('cookie') ?? '';
  const cookies = Object.fromEntries(
    cookieHeader
      .split(';')
      .filter(Boolean)
      .map((c) => {
        const eqIdx = c.indexOf('=');
        return [c.slice(0, eqIdx).trim(), decodeURIComponent(c.slice(eqIdx + 1).trim())];
      })
  );
  return cookies[SESSION_COOKIE] === SESSION_VALUE;
}

// POST /api/bookings — public, guest submits a booking request
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { apartmentId, apartmentName, guestName, guestPhone, guestEmail, adults, kids, message } = body;

    if (!apartmentId || !guestName || !guestPhone) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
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

// GET /api/bookings — admin only, fetch all requests
export async function GET(req: NextRequest) {
  if (!isAuthed(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const bookings = await prisma.bookingRequest.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(bookings);
}

// PATCH /api/bookings — admin only, update status
export async function PATCH(req: NextRequest) {
  if (!isAuthed(req)) {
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

// DELETE /api/bookings — admin only, delete a booking
export async function DELETE(req: NextRequest) {
  if (!isAuthed(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await req.json();
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

  await prisma.bookingRequest.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
