'use client';

import { useState, useEffect, useRef } from 'react';
import {
  X, Plus, Minus, User, Phone, Mail, MessageSquare,
  ChevronRight, CheckCircle2, AlertCircle, Loader2,
  CalendarDays, Clock,
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  apartmentId: string;
  apartmentTitle: string;
  terms: string;
}

type Step = 'form' | 'terms' | 'success';

export default function BookingModal({
  isOpen, onClose, apartmentId, apartmentTitle, terms,
}: Props) {
  const [step, setStep]               = useState<Step>('form');
  const [adults, setAdults]           = useState(1);
  const [kids, setKids]               = useState(0);
  const [guestName, setGuestName]     = useState('');
  const [guestPhone, setGuestPhone]   = useState('');
  const [guestEmail, setGuestEmail]   = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkInTime, setCheckInTime] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [checkOutTime, setCheckOutTime] = useState('');
  const [message, setMessage]         = useState('');
  const [agreed, setAgreed]           = useState(false);
  const [submitting, setSubmitting]   = useState(false);
  const [error, setError]             = useState('');
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep('form'); setAdults(1); setKids(0);
        setGuestName(''); setGuestPhone(''); setGuestEmail('');
        setCheckInDate(''); setCheckInTime(''); setCheckOutDate(''); setCheckOutTime('');
        setMessage(''); setAgreed(false); setSubmitting(false); setError('');
      }, 300);
    }
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  if (!isOpen) return null;

  const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
  const hasTerms = terms && terms.trim().length > 0;

  async function handleSubmit() {
    setError('');
    if (!guestName.trim()) { setError('Please enter your name.'); return; }
    if (!guestPhone.trim()) { setError('Please enter your phone number.'); return; }
    if (!agreed) { setError('Please agree to the terms & conditions.'); return; }
    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          apartmentId, apartmentName: apartmentTitle,
          guestName: guestName.trim(), guestPhone: guestPhone.trim(),
          guestEmail: guestEmail.trim() || null, adults, kids,
          checkInDate: checkInDate || null, checkInTime: checkInTime || null,
          checkOutDate: checkOutDate || null, checkOutTime: checkOutTime || null,
          message: message.trim() || null,
        }),
      });
      if (!res.ok) throw new Error();
      setStep('success');
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center"
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative w-full sm:max-w-lg bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100 flex-shrink-0">
          <div>
            <h2 className="font-display text-2xl text-stone-900">
              {step === 'success' ? 'Request Sent!' : step === 'terms' ? 'Terms & Conditions' : 'Book Apartment'}
            </h2>
            {step === 'form' && (
              <p className="font-body text-sm text-stone-400 mt-0.5 truncate max-w-[260px]">{apartmentTitle}</p>
            )}
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center transition flex-shrink-0" aria-label="Close">
            <X className="w-4 h-4 text-stone-600" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">

          {step === 'form' && (
            <div className="flex flex-col gap-5">
              {/* Guest counter */}
              <div className="bg-stone-50 rounded-xl border border-stone-100 p-4">
                <p className="font-body text-xs font-medium text-stone-500 uppercase tracking-wider mb-4">Number of Guests</p>
                <div className="flex flex-col gap-3">
                  <GuestCounter label="Adults" sub="Age 13+" value={adults} min={1} max={20} onChange={(v) => setAdults(clamp(v,1,20))} />
                  <GuestCounter label="Children" sub="Under 13" value={kids} min={0} max={20} onChange={(v) => setKids(clamp(v,0,20))} />
                </div>
              </div>

              {/* Date & Time */}
              <div className="bg-stone-50 rounded-xl border border-stone-100 p-4">
                <p className="font-body text-xs font-medium text-stone-500 uppercase tracking-wider mb-4">Check-in &amp; Check-out</p>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1.5">
                    <p className="font-body text-xs text-stone-500">Check-in</p>
                    <div className="flex gap-2">
                      <Field icon={<CalendarDays className="w-4 h-4 text-stone-400" />}>
                        <input
                          type="date"
                          value={checkInDate}
                          onChange={(e) => setCheckInDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          className="input-field"
                        />
                      </Field>
                      <Field icon={<Clock className="w-4 h-4 text-stone-400" />}>
                        <input
                          type="time"
                          value={checkInTime}
                          onChange={(e) => setCheckInTime(e.target.value)}
                          className="input-field"
                        />
                      </Field>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <p className="font-body text-xs text-stone-500">Check-out</p>
                    <div className="flex gap-2">
                      <Field icon={<CalendarDays className="w-4 h-4 text-stone-400" />}>
                        <input
                          type="date"
                          value={checkOutDate}
                          onChange={(e) => setCheckOutDate(e.target.value)}
                          min={checkInDate || new Date().toISOString().split('T')[0]}
                          className="input-field"
                        />
                      </Field>
                      <Field icon={<Clock className="w-4 h-4 text-stone-400" />}>
                        <input
                          type="time"
                          value={checkOutTime}
                          onChange={(e) => setCheckOutTime(e.target.value)}
                          className="input-field"
                        />
                      </Field>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact details */}
              <div className="flex flex-col gap-3">
                <p className="font-body text-xs font-medium text-stone-500 uppercase tracking-wider">Your Contact Details</p>
                <Field icon={<User className="w-4 h-4 text-stone-400" />}>
                  <input type="text" value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="Full name *" className="input-field" />
                </Field>
                <Field icon={<Phone className="w-4 h-4 text-stone-400" />}>
                  <input type="tel" value={guestPhone} onChange={(e) => setGuestPhone(e.target.value)} placeholder="Phone number *" className="input-field" />
                </Field>
                <Field icon={<Mail className="w-4 h-4 text-stone-400" />}>
                  <input type="email" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} placeholder="Email address (optional)" className="input-field" />
                </Field>
                <Field icon={<MessageSquare className="w-4 h-4 text-stone-400 mt-3" />} align="start">
                  <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Any special requests or questions? (optional)" rows={3} className="input-field resize-none" />
                </Field>
              </div>

              {/* Terms checkbox */}
              <label className="flex items-start gap-3 cursor-pointer select-none">
                <div className="relative flex-shrink-0 mt-0.5">
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="sr-only" />
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${agreed ? 'bg-stone-900 border-stone-900' : 'border-stone-300 bg-white'}`}>
                    {agreed && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                  </div>
                </div>
                <span className="font-body text-sm text-stone-600 leading-snug">
                  I agree to the{' '}
                  {hasTerms ? (
                    <button type="button" onClick={() => setStep('terms')} className="text-stone-900 underline underline-offset-2 hover:text-gold-500 transition-colors">Terms & Conditions</button>
                  ) : (
                    <span>booking conditions</span>
                  )}
                </span>
              </label>

              {error && (
                <div className="flex items-center gap-2 text-red-600 font-body text-sm bg-red-50 rounded-xl px-4 py-3">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />{error}
                </div>
              )}
            </div>
          )}

          {step === 'terms' && (
            <div className="bg-stone-50 rounded-xl border border-stone-100 p-5">
              <pre className="font-body text-sm text-stone-700 leading-relaxed whitespace-pre-wrap">{terms}</pre>
            </div>
          )}

          {step === 'success' && (
            <div className="flex flex-col items-center text-center gap-5 py-6">
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9 text-green-500" />
              </div>
              <div>
                <h3 className="font-display text-xl text-stone-900 mb-2">Booking Request Received</h3>
                <p className="font-body text-sm text-stone-500 leading-relaxed max-w-xs mx-auto">
                  Thank you! We have received your request for <strong>{apartmentTitle}</strong> and will contact you shortly to confirm availability.
                </p>
              </div>
              <div className="bg-stone-50 rounded-xl border border-stone-100 p-4 w-full text-left">
                <p className="font-body text-xs font-medium text-stone-500 uppercase tracking-wider mb-3">Summary</p>
                <div className="flex flex-col gap-1.5 font-body text-sm text-stone-700">
                  {checkInDate && (
                    <div className="flex justify-between"><span>Check-in</span><span className="font-medium">{checkInDate}{checkInTime ? ` at ${checkInTime}` : ''}</span></div>
                  )}
                  {checkOutDate && (
                    <div className="flex justify-between"><span>Check-out</span><span className="font-medium">{checkOutDate}{checkOutTime ? ` at ${checkOutTime}` : ''}</span></div>
                  )}
                  <div className="flex justify-between"><span>Adults</span><span className="font-medium">{adults}</span></div>
                  {kids > 0 && <div className="flex justify-between"><span>Children</span><span className="font-medium">{kids}</span></div>}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 pt-4 border-t border-stone-100 flex-shrink-0">
          {step === 'form' && (
            <button onClick={handleSubmit} disabled={submitting}
              className="w-full flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 disabled:opacity-60 text-white font-body font-medium py-4 rounded-xl transition text-base">
              {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Submitting…</> : <>Submit Booking Request <ChevronRight className="w-4 h-4" /></>}
            </button>
          )}
          {step === 'terms' && (
            <div className="flex gap-3">
              <button onClick={() => setStep('form')} className="flex-1 py-3 rounded-xl border border-stone-200 font-body text-sm text-stone-700 hover:bg-stone-50 transition">Back</button>
              <button onClick={() => { setAgreed(true); setStep('form'); }} className="flex-1 py-3 rounded-xl bg-stone-900 text-white font-body text-sm hover:bg-stone-800 transition">I Agree</button>
            </div>
          )}
          {step === 'success' && (
            <button onClick={onClose} className="w-full py-3 rounded-xl bg-stone-900 text-white font-body font-medium hover:bg-stone-800 transition">Close</button>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ icon, children, align = 'center' }: { icon: React.ReactNode; children: React.ReactNode; align?: 'center' | 'start' }) {
  return (
    <div className={`relative flex ${align === 'start' ? 'items-start' : 'items-center'}`}>
      <span className="absolute left-3.5 pointer-events-none">{icon}</span>
      <div className="w-full [&_.input-field]:w-full [&_.input-field]:pl-10 [&_.input-field]:pr-4 [&_.input-field]:py-3 [&_.input-field]:border [&_.input-field]:border-stone-200 [&_.input-field]:rounded-xl [&_.input-field]:font-body [&_.input-field]:text-sm [&_.input-field]:text-stone-900 [&_.input-field]:placeholder-stone-400 [&_.input-field]:focus:outline-none [&_.input-field]:focus:ring-2 [&_.input-field]:focus:ring-stone-900 [&_.input-field]:transition">
        {children}
      </div>
    </div>
  );
}

function GuestCounter({ label, sub, value, min, max, onChange }: {
  label: string; sub: string; value: number; min: number; max: number; onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="font-body text-sm font-medium text-stone-800">{label}</p>
        <p className="font-body text-xs text-stone-400">{sub}</p>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min}
          className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 disabled:opacity-30 disabled:cursor-not-allowed transition">
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="font-body text-base font-medium text-stone-900 w-5 text-center">{value}</span>
        <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max}
          className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-stone-700 hover:bg-stone-100 disabled:opacity-30 disabled:cursor-not-allowed transition">
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
