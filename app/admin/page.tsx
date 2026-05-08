// app/admin/page.tsx
import { isAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import AdminAuthGuard from '@/components/admin/AdminAuthGuard';
import { Building2, Images, CheckCircle, CalendarCheck, Bell, Plus, Settings } from 'lucide-react';

async function getStats() {
  const [aptCount, imageCount, newBookings, totalBookings] = await Promise.all([
    prisma.apartment.count(),
    prisma.apartmentImage.count(),
    prisma.bookingRequest.count({ where: { status: 'new' } }),
    prisma.bookingRequest.count(),
  ]);
  return { aptCount, imageCount, newBookings, totalBookings };
}

export default async function AdminDashboard() {
  const authed = isAuthenticated();
  if (!authed) redirect('/admin/login');

  const { aptCount, imageCount, newBookings, totalBookings } = await getStats();

  return (
    <div className="p-8">
      <div className="mb-10">
        <h1 className="font-display text-3xl text-stone-900 mb-1">Dashboard</h1>
        <p className="font-body text-stone-500 text-sm">Manage your Centaurus Apartments listings</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Total Apartments', value: aptCount,       icon: Building2,     color: 'text-stone-700' },
          { label: 'Total Images',     value: imageCount,     icon: Images,        color: 'text-stone-700' },
          { label: 'New Bookings',     value: newBookings,    icon: Bell,          color: newBookings > 0 ? 'text-blue-600' : 'text-stone-700' },
          { label: 'Total Requests',   value: totalBookings,  icon: CalendarCheck, color: 'text-stone-700' },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-stone-100">
              <div className="flex items-center justify-between mb-3">
                <Icon className={`w-5 h-5 ${s.color}`} />
                <span className="font-display text-3xl text-stone-900">{s.value}</span>
              </div>
              <p className="font-body text-xs text-stone-500">{s.label}</p>
            </div>
          );
        })}
      </div>

      {/* New bookings alert */}
      {newBookings > 0 && (
        <Link
          href="/admin/bookings"
          className="flex items-center gap-4 bg-blue-50 border border-blue-100 rounded-2xl p-5 mb-6 hover:bg-blue-100 transition"
        >
          <span className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
            <Bell className="w-5 h-5 text-white" />
          </span>
          <div>
            <p className="font-body font-medium text-blue-900">
              {newBookings} new booking request{newBookings > 1 ? 's' : ''} waiting
            </p>
            <p className="font-body text-sm text-blue-600">Click to review and contact guests</p>
          </div>
        </Link>
      )}

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/admin/apartments/new"
          className="flex items-center gap-4 bg-stone-900 text-white rounded-2xl p-6 hover:bg-stone-800 transition group"
        >
          <Plus className="w-7 h-7 flex-shrink-0" />
          <div>
            <p className="font-body font-medium">Add New Apartment</p>
            <p className="font-body text-sm text-stone-400">Create a new listing</p>
          </div>
        </Link>
        <Link
          href="/admin/bookings"
          className="flex items-center gap-4 bg-white border border-stone-200 rounded-2xl p-6 hover:border-stone-400 transition"
        >
          <CalendarCheck className="w-7 h-7 text-stone-700 flex-shrink-0" />
          <div>
            <p className="font-body font-medium text-stone-900">Booking Requests</p>
            <p className="font-body text-sm text-stone-400">View & manage guest bookings</p>
          </div>
        </Link>
        <Link
          href="/admin/settings"
          className="flex items-center gap-4 bg-white border border-stone-200 rounded-2xl p-6 hover:border-stone-400 transition"
        >
          <Settings className="w-7 h-7 text-stone-700 flex-shrink-0" />
          <div>
            <p className="font-body font-medium text-stone-900">Manage Settings</p>
            <p className="font-body text-sm text-stone-400">Hero slider, contact info & terms</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
