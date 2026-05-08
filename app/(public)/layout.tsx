// app/(public)/layout.tsx
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import ToasterProvider from '@/components/ToasterProvider';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ToasterProvider />
      <Navbar />
      <main className="pt-16 md:pt-20">{children}</main>
      <Footer />
    </>
  );
}
