// app/admin/page.tsx
import { isAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import AdminAuthGuard from '@/components/admin/AdminAuthGuard';

async function getStats() {
  const [aptCount, imageCount] = await Promise.all([
    prisma.apartment.count(),
    prisma.apartmentImage.count(),
  ]);
  return { aptCount, imageCount };
}

export default async function AdminDashboard() {
  const authed = isAuthenticated();
  if (!authed) redirect('/admin/login');

  const { aptCount, imageCount } = await getStats();

  return (
    <div className="p-8">
      <div className="mb-10">
        <h1 className="font-display text-3xl text-stone-900 mb-1">Dashboard</h1>
        <p className="font-body text-stone-500 text-sm">
          Manage your Centaurus Apartments listings
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        {[
          { label: 'Total Apartments', value: aptCount, icon: '🏠' },
          { label: 'Total Images', value: imageCount, icon: '🖼️' },
          { label: 'Active Listings', value: aptCount, icon: '✅' },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">{s.icon}</span>
              <span className="font-display text-4xl text-stone-900">{s.value}</span>
            </div>
            <p className="font-body text-sm text-stone-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/admin/apartments/new"
          className="flex items-center gap-4 bg-stone-900 text-white rounded-2xl p-6 hover:bg-stone-800 transition group"
        >
          <span className="text-3xl">➕</span>
          <div>
            <p className="font-body font-medium">Add New Apartment</p>
            <p className="font-body text-sm text-stone-400">Create a new listing</p>
          </div>
        </Link>
        <Link
          href="/admin/settings"
          className="flex items-center gap-4 bg-white border border-stone-200 rounded-2xl p-6 hover:border-stone-400 transition"
        >
          <span className="text-3xl">⚙️</span>
          <div>
            <p className="font-body font-medium text-stone-900">Manage Settings</p>
            <p className="font-body text-sm text-stone-400">Hero slider & contact info</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
