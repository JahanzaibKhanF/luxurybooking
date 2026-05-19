// app/(public)/page.tsx
export const revalidate = 60; // ISR: regenerate every 60 seconds

import { prisma } from '@/lib/prisma';
import HeroSlider from '@/components/public/HeroSlider';
import ApartmentCard from '@/components/public/ApartmentCard';
import { Mountain, Sparkles, Building2 } from 'lucide-react';

export const metadata = {
  title: 'Centaurus Luxury Apartments – Islamabad',
  description:
    'Browse premium furnished apartments at Centaurus, Islamabad. Stunning Margalla views, world-class finishes, prime location.',
  openGraph: {
    title: 'Centaurus Luxury Apartments – Islamabad',
    description:
      'Premium furnished apartments in the heart of Islamabad with breathtaking Margalla views.',
    url: 'https://centaurusluxuryliving.com',
    type: 'website',
  },
};

async function getHeroImages(): Promise<string[]> {
  try {
    const setting = await prisma.setting.findUnique({ where: { key: 'hero' } });
    if (!setting) return [];
    const parsed = JSON.parse(setting.value);
    return parsed.map((item: string | { url: string }) =>
      typeof item === 'string' ? item : item.url
    );
  } catch {
    return [];
  }
}

async function getApartments() {
  return prisma.apartment.findMany({
    orderBy: { createdAt: 'desc' },
    include: { images: true },
  });
}

async function getHomeText() {
  const [heading, subtext, badge] = await Promise.all([
    prisma.setting.findUnique({ where: { key: 'home_heading' } }),
    prisma.setting.findUnique({ where: { key: 'home_subtext' } }),
    prisma.setting.findUnique({ where: { key: 'home_badge' } }),
  ]);
  return {
    heading: heading?.value ?? 'Centaurus Luxury Living',
    subtext: subtext?.value ?? 'Each apartment at Centaurus has been thoughtfully appointed to deliver an unparalleled experience of comfort and elegance.',
    badge: badge?.value ?? 'Our Collection',
  };
}

export default async function HomePage() {
  const [heroImages, apartments, homeText] = await Promise.all([
    getHeroImages(),
    getApartments(),
    getHomeText(),
  ]);

  return (
    <>
      {/* Hero */}
      <HeroSlider images={heroImages} />

      {/* Apartments Section */}
      <section id="apartments" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 scroll-mt-20">
        {/* Section header */}
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl md:text-5xl text-stone-900 leading-tight">
            {homeText.heading}
          </h2>
          <p className="font-body text-stone-500 mt-5 max-w-xl mx-auto leading-relaxed">
            {homeText.subtext}
          </p>
          <p className="text-gold-400 font-body text-sm tracking-[0.3em] uppercase mt-5">
            {homeText.badge}
          </p>
          <div className="w-16 h-px bg-gold-400 mx-auto mt-3" />
        </div>

        {/* Grid */}
        {apartments.length === 0 ? (
          <div className="text-center py-20 text-stone-400 font-body">
            No apartments listed yet. Check back soon.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {apartments.map((apt, i) => (
              <ApartmentCard key={apt.id} apartment={apt} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* Why Centaurus */}
      <section className="bg-stone-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-gold-400 font-body text-sm tracking-[0.3em] uppercase mb-3">
              The Centaurus Difference
            </p>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Living Redefined
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {[
              { icon: <Mountain className="w-9 h-9 text-gold-400" />, title: 'Margalla Views', desc: 'Wake up to breathtaking mountain vistas every morning from your private residence.' },
              { icon: <Sparkles className="w-9 h-9 text-gold-400" />, title: 'Premium Finishes', desc: 'Marble countertops, hardwood floors, and designer fixtures throughout every apartment.' },
              { icon: <Building2 className="w-9 h-9 text-gold-400" />, title: 'Prime Location', desc: 'In the heart of Islamabad, steps from world-class dining, shopping, and business.' },
            ].map((f) => (
              <div key={f.title} className="flex flex-col items-center gap-4">
                <span className="flex items-center justify-center">{f.icon}</span>
                <h3 className="font-body text-lg font-semibold text-gold-300 tracking-wide">{f.title}</h3>
                <p className="font-body text-stone-400 leading-relaxed text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
