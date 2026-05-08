'use client';

import { useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import BookingModal from './BookingModal';

interface Props {
  apartmentId: string;
  apartmentTitle: string;
  terms: string;
}

export default function BookingButton({ apartmentId, apartmentTitle, terms }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="w-full flex items-center justify-center gap-3 bg-gold-300 hover:bg-gold-400 text-stone-900 font-body font-semibold py-4 rounded-2xl transition-all text-base shadow-sm hover:shadow-md"
      >
        <CalendarCheck className="w-5 h-5" />
        Book Now
      </button>

      <BookingModal
        isOpen={open}
        onClose={() => setOpen(false)}
        apartmentId={apartmentId}
        apartmentTitle={apartmentTitle}
        terms={terms}
      />
    </>
  );
}
