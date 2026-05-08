import { Building2 } from 'lucide-react';
// app/admin/apartments/page.tsx
import { isAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import Image from 'next/image';
import DeleteApartmentButton from '@/components/admin/DeleteApartmentButton';

export default async function AdminApartmentsPage() {
  if (!isAuthenticated()) redirect('/admin/login');

  const apartments = await prisma.apartment.findMany({
    orderBy: { createdAt: 'desc' },
    include: { images: true },
  });

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl text-stone-900 mb-1">Apartments</h1>
          <p className="font-body text-stone-500 text-sm">{apartments.length} listings</p>
        </div>
        <Link
          href="/admin/apartments/new"
          className="bg-stone-900 text-white font-body px-5 py-2.5 rounded-xl hover:bg-stone-800 transition text-sm"
        >
          + Add New
        </Link>
      </div>

      {apartments.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-stone-100">
          <p className="font-body text-stone-400 mb-4">No apartments yet</p>
          <Link
            href="/admin/apartments/new"
            className="text-stone-900 font-body underline underline-offset-4 text-sm"
          >
            Add your first apartment
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-stone-50 border-b border-stone-100">
              <tr>
                <th className="text-left font-body text-xs text-stone-500 uppercase tracking-wider px-6 py-4">
                  Apartment
                </th>
                <th className="text-left font-body text-xs text-stone-500 uppercase tracking-wider px-6 py-4 hidden sm:table-cell">
                  Type
                </th>
                <th className="text-left font-body text-xs text-stone-500 uppercase tracking-wider px-6 py-4 hidden md:table-cell">
                  View
                </th>
                <th className="text-left font-body text-xs text-stone-500 uppercase tracking-wider px-6 py-4 hidden md:table-cell">
                  Images
                </th>
                <th className="px-6 py-4" />
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {apartments.map((apt) => {
                const cover =
                  apt.images.find((i) => i.id === apt.coverId) ?? apt.images[0];
                return (
                  <tr key={apt.id} className="hover:bg-stone-50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-lg overflow-hidden bg-stone-100 flex-shrink-0">
                          {cover ? (
                            <Image
                              src={cover.url}
                              alt={apt.title}
                              width={56}
                              height={56}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-stone-300">
                              <Building2 className="w-6 h-6" />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="font-body font-medium text-stone-900 text-sm">
                            {apt.title}
                          </p>
                          <p className="font-body text-stone-400 text-xs mt-0.5">
                            {new Date(apt.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden sm:table-cell">
                      <span className="font-body text-sm text-stone-600">{apt.type}</span>
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <span className="font-body text-sm text-stone-600">{apt.view}</span>
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <span className="font-body text-sm text-stone-600">
                        {apt.images.length}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3 justify-end">
                        <Link
                          href={`/admin/apartments/${apt.id}/edit`}
                          className="font-body text-sm text-stone-600 hover:text-stone-900 underline underline-offset-4 transition"
                        >
                          Edit
                        </Link>
                        <DeleteApartmentButton id={apt.id} title={apt.title} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
