// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';
import { prisma } from '@/lib/prisma';

export const revalidate = 60;

async function getSiteSettings() {
  try {
    const [faviconSetting, logoTextSetting] = await Promise.all([
      prisma.setting.findUnique({ where: { key: 'favicon_url' } }),
      prisma.setting.findUnique({ where: { key: 'logo_text' } }),
    ]);
    return {
      faviconUrl: faviconSetting?.value ?? '',
      brandName: logoTextSetting?.value ?? 'Centaurus Apartments',
    };
  } catch {
    return { faviconUrl: '', brandName: 'Centaurus Apartments' };
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const { faviconUrl, brandName } = await getSiteSettings();

  const icons: Metadata['icons'] = faviconUrl
    ? { icon: faviconUrl, shortcut: faviconUrl, apple: faviconUrl }
    : undefined;

  return {
    title: `${brandName} – Luxury Living in Islamabad`,
    description:
      'Premium apartments at Centaurus, Islamabad. Stunning Margalla views, world-class amenities, and sophisticated interiors.',
    keywords: ['centaurus', 'apartments', 'islamabad', 'luxury', 'margalla view'],
    ...(icons ? { icons } : {}),
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
