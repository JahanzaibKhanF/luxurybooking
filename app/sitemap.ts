// app/sitemap.ts
// Dynamic sitemap — auto-includes all apartments.
// When you add a new apartment in the admin, it appears here automatically.
import { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://centaurusluxuryliving.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  // Dynamic apartment pages
  let apartmentPages: MetadataRoute.Sitemap = [];
  try {
    const apartments = await prisma.apartment.findMany({
      select: { id: true, updatedAt: true },
    });
    apartmentPages = apartments.map((apt) => ({
      url: `${BASE_URL}/apartments/${apt.id}`,
      lastModified: apt.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    }));
  } catch {
    // DB unavailable at build time — skip dynamic pages
  }

  return [...staticPages, ...apartmentPages];
}
