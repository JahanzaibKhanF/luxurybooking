// app/admin/apartments/[id]/edit/page.tsx
import { isAuthenticated } from '@/lib/auth';
import { redirect, notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import ApartmentForm from '@/components/admin/ApartmentForm';

interface Props {
  params: { id: string };
}

export default async function EditApartmentPage({ params }: Props) {
  if (!isAuthenticated()) redirect('/admin/login');

  const apartment = await prisma.apartment.findUnique({
    where: { id: params.id },
    include: { images: true },
  });

  if (!apartment) notFound();

  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-stone-900 mb-1">Edit Apartment</h1>
        <p className="font-body text-stone-500 text-sm">
          Update the details for <strong>{apartment.title}</strong>.
        </p>
      </div>
      <ApartmentForm mode="edit" apartment={apartment} />
    </div>
  );
}
