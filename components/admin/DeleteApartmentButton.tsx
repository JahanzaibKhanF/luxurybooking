// components/admin/DeleteApartmentButton.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

interface Props {
  id: string;
  title: string;
}

export default function DeleteApartmentButton({ id, title }: Props) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleDelete() {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/apartments/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('Apartment deleted');
        router.refresh();
      } else {
        toast.error('Failed to delete');
      }
    } catch {
      toast.error('Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="font-body text-sm text-red-500 hover:text-red-700 transition disabled:opacity-50"
    >
      {loading ? '…' : 'Delete'}
    </button>
  );
}
