// app/(public)/layout.tsx
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import ToasterProvider from '@/components/ToasterProvider';
import { prisma } from '@/lib/prisma';

export const revalidate = 60;

async function getLayoutSettings() {
  try {
    const [logoText, logoSubtext, locationName, mapLink] = await Promise.all([
      prisma.setting.findUnique({ where: { key: 'logo_text' } }),
      prisma.setting.findUnique({ where: { key: 'logo_subtext' } }),
      prisma.setting.findUnique({ where: { key: 'office_location_name' } }),
      prisma.setting.findUnique({ where: { key: 'office_map_link' } }),
    ]);
    return {
      logoText: logoText?.value ?? 'Centaurus',
      logoSubtext: logoSubtext?.value ?? 'Luxury Living',
      officeLocationName: locationName?.value ?? '',
      officeMapLink: mapLink?.value ?? '',
    };
  } catch {
    return { logoText: 'Centaurus', logoSubtext: 'Luxury Living', officeLocationName: '', officeMapLink: '' };
  }
}

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { logoText, logoSubtext, officeLocationName, officeMapLink } = await getLayoutSettings();
  const hasLocation = Boolean(officeLocationName);

  return (
    <>
      <ToasterProvider />
      <Navbar
        logoText={logoText}
        logoSubtext={logoSubtext}
        officeLocationName={officeLocationName || undefined}
        officeMapLink={officeMapLink || undefined}
      />
      {/* pt accounts for top utility bar (32px) + navbar (64px mobile / 80px md) */}
      <main className={hasLocation ? 'pt-24 md:pt-28' : 'pt-16 md:pt-20'}>{children}</main>
      <Footer
        officeLocationName={officeLocationName || undefined}
        officeMapLink={officeMapLink || undefined}
      />
    </>
  );
}
