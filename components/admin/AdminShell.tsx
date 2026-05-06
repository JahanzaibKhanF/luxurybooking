// components/admin/AdminShell.tsx
'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import AdminSidebar from './AdminSidebar';

export default function AdminShell({
  children,
  authed,
}: {
  children: React.ReactNode;
  authed: boolean;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login';
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => { setDrawerOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  if (isLoginPage || !authed) {
    return <div className="min-h-screen">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-stone-50 flex">
      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-col md:w-56 md:shrink-0">
        <div className="fixed top-0 left-0 w-56 h-screen">
          <AdminSidebar />
        </div>
      </div>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-50 flex flex-col w-64 max-w-[80vw] h-full bg-white shadow-2xl">
            <AdminSidebar onClose={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <header className="md:hidden sticky top-0 z-30 flex items-center gap-3 px-4 py-3 bg-white border-b border-stone-100 shadow-sm">
          <button
            onClick={() => setDrawerOpen(true)}
            className="p-2 rounded-lg text-stone-600 hover:bg-stone-100 transition"
            aria-label="Open menu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          <span className="font-display text-lg text-stone-900">Centaurus</span>
          <span className="font-body text-[10px] tracking-widest uppercase text-stone-400 mt-0.5">Admin</span>
        </header>

        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
