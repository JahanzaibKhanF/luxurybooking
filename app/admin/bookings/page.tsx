// app/admin/bookings/page.tsx
import { isAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import BookingsPanel from '@/components/admin/BookingsPanel';

export const dynamic = 'force-dynamic';

export default async function BookingsPage() {
  if (!isAuthenticated()) redirect('/admin/login');

  const bookings = await prisma.bookingRequest.findMany({
    orderBy: { createdAt: 'desc' },
  });

  // Serialize dates to strings
  const serialized = bookings.map((b) => ({
    ...b,
    createdAt: b.createdAt.toISOString(),
  }));

  const newCount = bookings.filter((b) => b.status === 'new').length;

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-stone-900 mb-1">Booking Requests</h1>
        <p className="font-body text-stone-500 text-sm">
          {newCount > 0
            ? `You have ${newCount} new booking request${newCount > 1 ? 's' : ''} waiting.`
            : 'All booking requests from guests.'}
        </p>
      </div>
      <BookingsPanel initialBookings={serialized} />
    </div>
  );
}
