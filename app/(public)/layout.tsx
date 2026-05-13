// app/(public)/layout.tsx
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import ToasterProvider from '@/components/ToasterProvider';
import { prisma } from '@/lib/prisma';

export const revalidate = 60;

async function getLogoSettings() {
  try {
    const [logoText, logoSubtext] = await Promise.all([
      prisma.setting.findUnique({ where: { key: 'logo_text' } }),
      prisma.setting.findUnique({ where: { key: 'logo_subtext' } }),
    ]);
    return {
      logoText: logoText?.value ?? 'Centaurus',
      logoSubtext: logoSubtext?.value ?? 'Luxury Living',
    };
  } catch {
    return { logoText: 'Centaurus', logoSubtext: 'Luxury Living' };
  }
}

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { logoText, logoSubtext } = await getLogoSettings();

  return (
    <>
      <ToasterProvider />
      <Navbar logoText={logoText} logoSubtext={logoSubtext} />
      <main className="pt-16 md:pt-20">{children}</main>
      <Footer />
    </>
  );
}
