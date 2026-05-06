// app/admin/apartments/new/page.tsx
import { isAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import ApartmentForm from '@/components/admin/ApartmentForm';

export default function NewApartmentPage() {
  if (!isAuthenticated()) redirect('/admin/login');

  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-stone-900 mb-1">Add Apartment</h1>
        <p className="font-body text-stone-500 text-sm">
          Fill in the details below to create a new listing.
        </p>
      </div>
      <ApartmentForm mode="create" />
    </div>
  );
}
