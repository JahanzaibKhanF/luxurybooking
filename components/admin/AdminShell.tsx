// components/admin/AdminShell.tsx
'use client';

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

  if (isLoginPage || !authed) {
    // Login page: full-screen, no sidebar
    return <div className="min-h-screen">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-stone-50 flex">
      <AdminSidebar />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
