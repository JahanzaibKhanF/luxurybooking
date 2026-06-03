'use client';

import { useState } from 'react';
import {
  Phone, Mail, Users, Baby, MessageSquare,
  Building2, Clock, CheckCheck, PhoneCall, Trash2, Bell, CalendarDays,
} from 'lucide-react';
import toast from 'react-hot-toast';

interface Booking {
  id: string;
  apartmentName: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string | null;
  adults: number;
  kids: number;
  checkInDate: string | null;
  checkInTime: string | null;
  checkOutDate: string | null;
  checkOutTime: string | null;
  message: string | null;
  status: string;
  createdAt: string;
}

interface Props {
  initialBookings: Booking[];
}

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  new:       { label: 'New',       color: 'text-blue-700',  bg: 'bg-blue-50 border-blue-100' },
  contacted: { label: 'Contacted', color: 'text-amber-700', bg: 'bg-amber-50 border-amber-100' },
  done:      { label: 'Done',      color: 'text-green-700', bg: 'bg-green-50 border-green-100' },
};

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function BookingsPanel({ initialBookings }: Props) {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [filter, setFilter] = useState<'all' | 'new' | 'contacted' | 'done'>('all');

  const filtered = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);
  const newCount = bookings.filter((b) => b.status === 'new').length;

  async function updateStatus(id: string, status: string) {
    try {
      const res = await fetch('/api/bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) throw new Error();
      setBookings((prev) => prev.map((b) => b.id === id ? { ...b, status } : b));
      toast.success('Status updated');
    } catch {
      toast.error('Failed to update status');
    }
  }

  async function deleteBooking(id: string) {
    if (!confirm('Delete this booking request?')) return;
    try {
      const res = await fetch('/api/bookings', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error();
      setBookings((prev) => prev.filter((b) => b.id !== id));
      toast.success('Booking deleted');
    } catch {
      toast.error('Failed to delete');
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header row */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <h2 className="font-body font-medium text-stone-900 text-sm uppercase tracking-wider">
            Booking Requests
          </h2>
          {newCount > 0 && (
            <span className="flex items-center gap-1.5 bg-blue-600 text-white font-body text-xs px-2.5 py-1 rounded-full">
              <Bell className="w-3 h-3" /> {newCount} new
            </span>
          )}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-1 bg-stone-100 rounded-xl p-1">
          {(['all', 'new', 'contacted', 'done'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg font-body text-xs capitalize transition-all ${
                filter === f ? 'bg-white shadow-sm text-stone-900 font-medium' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              {f === 'all' ? `All (${bookings.length})` : f === 'new' ? `New (${bookings.filter(b=>b.status==='new').length})` : f === 'contacted' ? `Contacted (${bookings.filter(b=>b.status==='contacted').length})` : `Done (${bookings.filter(b=>b.status==='done').length})`}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-stone-400 font-body text-sm bg-white rounded-2xl border border-stone-100">
          No booking requests {filter !== 'all' ? `with status "${filter}"` : 'yet'}.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filtered.map((b) => {
            const cfg = STATUS_CONFIG[b.status] ?? STATUS_CONFIG.new;
            return (
              <div key={b.id} className="bg-white rounded-2xl border border-stone-100 p-5 flex flex-col gap-4">
                {/* Top row */}
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="flex flex-col gap-0.5">
                    <p className="font-body font-semibold text-stone-900 text-base">{b.guestName}</p>
                    <div className="flex items-center gap-1.5 font-body text-xs text-stone-400">
                      <Clock className="w-3 h-3" />
                      {timeAgo(b.createdAt)}
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full font-body text-xs border font-medium ${cfg.bg} ${cfg.color}`}>
                    {cfg.label}
                  </span>
                </div>

                {/* Apartment */}
                <div className="flex items-center gap-2 font-body text-sm text-stone-600 bg-stone-50 rounded-xl px-3 py-2.5">
                  <Building2 className="w-4 h-4 text-stone-400 flex-shrink-0" />
                  {b.apartmentName}
                </div>

                {/* Check-in / Check-out dates */}
                {(b.checkInDate || b.checkOutDate) && (
                  <div className="grid grid-cols-2 gap-2">
                    {b.checkInDate && (
                      <div className="flex items-center gap-2.5 p-3 rounded-xl border border-stone-100 bg-stone-50">
                        <CalendarDays className="w-4 h-4 text-gold-500 flex-shrink-0" />
                        <div>
                          <p className="font-body text-xs text-stone-400">Check-in</p>
                          <p className="font-body text-sm text-stone-900 font-medium">{b.checkInDate}</p>
                          {b.checkInTime && <p className="font-body text-xs text-stone-500">{b.checkInTime}</p>}
                        </div>
                      </div>
                    )}
                    {b.checkOutDate && (
                      <div className="flex items-center gap-2.5 p-3 rounded-xl border border-stone-100 bg-stone-50">
                        <CalendarDays className="w-4 h-4 text-gold-500 flex-shrink-0" />
                        <div>
                          <p className="font-body text-xs text-stone-400">Check-out</p>
                          <p className="font-body text-sm text-stone-900 font-medium">{b.checkOutDate}</p>
                          {b.checkOutTime && <p className="font-body text-xs text-stone-500">{b.checkOutTime}</p>}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Contact & guest details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a href={`tel:${b.guestPhone}`} className="flex items-center gap-2.5 p-3 rounded-xl border border-stone-100 hover:border-stone-300 hover:bg-stone-50 transition group">
                    <Phone className="w-4 h-4 text-gold-500 flex-shrink-0" />
                    <div>
                      <p className="font-body text-xs text-stone-400">Phone</p>
                      <p className="font-body text-sm text-stone-900 font-medium group-hover:text-gold-600 transition">{b.guestPhone}</p>
                    </div>
                  </a>
                  {b.guestEmail ? (
                    <a href={`mailto:${b.guestEmail}`} className="flex items-center gap-2.5 p-3 rounded-xl border border-stone-100 hover:border-stone-300 hover:bg-stone-50 transition group">
                      <Mail className="w-4 h-4 text-gold-500 flex-shrink-0" />
                      <div>
                        <p className="font-body text-xs text-stone-400">Email</p>
                        <p className="font-body text-sm text-stone-900 font-medium truncate max-w-[180px] group-hover:text-gold-600 transition">{b.guestEmail}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-2.5 p-3 rounded-xl border border-stone-100 opacity-40">
                      <Mail className="w-4 h-4 text-stone-400 flex-shrink-0" />
                      <div>
                        <p className="font-body text-xs text-stone-400">Email</p>
                        <p className="font-body text-sm text-stone-500">Not provided</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-2.5 p-3 rounded-xl border border-stone-100">
                    <Users className="w-4 h-4 text-stone-400 flex-shrink-0" />
                    <div>
                      <p className="font-body text-xs text-stone-400">Adults</p>
                      <p className="font-body text-sm text-stone-900 font-medium">{b.adults}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 p-3 rounded-xl border border-stone-100">
                    <Baby className="w-4 h-4 text-stone-400 flex-shrink-0" />
                    <div>
                      <p className="font-body text-xs text-stone-400">Children</p>
                      <p className="font-body text-sm text-stone-900 font-medium">{b.kids}</p>
                    </div>
                  </div>
                </div>

                {/* Message */}
                {b.message && (
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-stone-50 border border-stone-100">
                    <MessageSquare className="w-4 h-4 text-stone-400 flex-shrink-0 mt-0.5" />
                    <p className="font-body text-sm text-stone-600 leading-relaxed">{b.message}</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-2 flex-wrap border-t border-stone-100 pt-3">
                  {b.status !== 'contacted' && (
                    <button
                      onClick={() => updateStatus(b.id, 'contacted')}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 border border-amber-100 text-amber-700 font-body text-xs hover:bg-amber-100 transition"
                    >
                      <PhoneCall className="w-3.5 h-3.5" /> Mark Contacted
                    </button>
                  )}
                  {b.status !== 'done' && (
                    <button
                      onClick={() => updateStatus(b.id, 'done')}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-green-50 border border-green-100 text-green-700 font-body text-xs hover:bg-green-100 transition"
                    >
                      <CheckCheck className="w-3.5 h-3.5" /> Mark Done
                    </button>
                  )}
                  {b.status !== 'new' && (
                    <button
                      onClick={() => updateStatus(b.id, 'new')}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 font-body text-xs hover:bg-blue-100 transition"
                    >
                      Reset to New
                    </button>
                  )}
                  <button
                    onClick={() => deleteBooking(b.id)}
                    className="ml-auto flex items-center gap-1.5 px-3 py-2 rounded-xl text-red-500 font-body text-xs hover:bg-red-50 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
