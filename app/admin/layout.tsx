// app/admin/layout.tsx
import { isAuthenticated } from '@/lib/auth';
import AdminSidebar from '@/components/admin/AdminSidebar';
import ToasterProvider from '@/components/ToasterProvider';
import AdminShell from '@/components/admin/AdminShell';

export const metadata = {
  title: 'Admin – Centaurus Apartments',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const authed = isAuthenticated();
  return (
    <AdminShell authed={authed}>
      <ToasterProvider />
      {children}
    </AdminShell>
  );
}
