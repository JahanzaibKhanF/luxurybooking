// components/admin/AdminSidebar.tsx
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import clsx from 'clsx';

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: '📊', exact: true },
  { href: '/admin/apartments', label: 'Apartments', icon: '🏠' },
  { href: '/admin/settings', label: 'Settings', icon: '⚙️' },
];

interface Props {
  onClose?: () => void;
}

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
          <p className="font-body text-[10px] tracking-[0.25em] uppercase text-gold-400">
            Admin Panel
          </p>
        </Link>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-2 p-1.5 rounded-lg text-stone-400 hover:text-stone-900 hover:bg-stone-100 transition"
            aria-label="Close menu"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        )}
      </div>

      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 admin-sidebar overflow-y-auto">
        {NAV.map((item) => {
          const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl font-body text-sm transition-all',
                active
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
              )}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 pb-6 flex flex-col gap-2">
        <Link
          href="/"
          target="_blank"
          onClick={onClose}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-body text-sm text-stone-500 hover:text-stone-900 hover:bg-stone-50 transition"
        >
          <span>🌐</span> View Site
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-body text-sm text-red-500 hover:bg-red-50 transition w-full text-left"
        >
          <span>🚪</span> Logout
        </button>
      </div>
    </aside>
  );
}
