// components/admin/AdminSidebar.tsx
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import clsx from 'clsx';
import {
  LayoutDashboard, Building2, CalendarCheck, Settings,
  Globe, LogOut, X,
} from 'lucide-react';

const NAV = [
  { href: '/admin',           label: 'Dashboard',        icon: LayoutDashboard, exact: true },
  { href: '/admin/apartments', label: 'Apartments',       icon: Building2 },
  { href: '/admin/bookings',   label: 'Bookings',         icon: CalendarCheck },
  { href: '/admin/settings',   label: 'Settings',         icon: Settings },
];

interface Props { onClose?: () => void; }

export default function AdminSidebar({ onClose }: Props) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <aside className="w-56 bg-white border-r border-stone-100 flex flex-col h-full">
      <div className="px-6 py-6 border-b border-stone-100 flex items-center justify-between">
        <Link href="/" className="block" onClick={onClose}>
          <p className="font-display text-xl text-stone-900">Centaurus</p>
          <p className="font-body text-[10px] tracking-[0.25em] uppercase text-gold-400">Admin Panel</p>
        </Link>
        {onClose && (
          <button onClick={onClose} className="ml-2 p-1.5 rounded-lg text-stone-400 hover:text-stone-900 hover:bg-stone-100 transition" aria-label="Close menu">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 admin-sidebar overflow-y-auto">
        {NAV.map((item) => {
          const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl font-body text-sm transition-all',
                active ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 pb-6 flex flex-col gap-1">
        <Link
          href="/"
          target="_blank"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-body text-sm text-stone-500 hover:text-stone-900 hover:bg-stone-50 transition"
        >
          <Globe className="w-4 h-4" /> View Site
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-body text-sm text-red-500 hover:bg-red-50 transition w-full text-left"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>
    </aside>
  );
}
