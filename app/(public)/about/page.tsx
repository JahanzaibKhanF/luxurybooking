// app/(public)/about/page.tsx
import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'About Us | Centaurus Luxury Living',
  description:
    'Centaurus Luxury Living is a premium property management and hospitality service owned and operated by Ishtiaq Ali — providing high-end short-term stays within The Centaurus, Islamabad.',
};

// Default sections
const DEFAULT_SECTIONS = [
  {
    id: 'a1',
    type: 'two-col',
    badge: 'Our Story',
    title: 'Who We Are',
    paragraphs: [
      'Centaurus Luxury Living is a premium property management and hospitality service owned and operated by <strong>Ishtiaq Ali</strong>. We specialise in high-end, short-term residential stays within <strong>The Centaurus, Islamabad</strong> — one of Pakistan\'s most iconic mixed-use developments.',
      'Our business currently manages a curated portfolio of <strong>10 luxury apartments</strong>, each selected and prepared to deliver a genuine five-star experience. We combine the prestige of a world-class address with the warmth and attentiveness of personal, professional management.',
    ],
  },
  {
    id: 'a2',
    type: 'two-col',
    badge: 'Our Authority',
    title: 'Legally Authorised',
    paragraphs: [
      'Every apartment in our portfolio is operated under a formal, written lease agreement with the respective unit owner. These agreements explicitly grant us the legal right to host guests on a daily or nightly basis.',
      'For example, our agreement for <strong>Apartment 1903</strong> specifically authorises short-term guest hosting — giving our guests complete peace of mind that their stay is fully above-board and legally compliant.',
    ],
  },
  {
    id: 'a3',
    type: 'disclaimer',
    title: 'Independent Provider Disclaimer',
    body: '<strong>Centaurus Luxury Living is an independent rental agency.</strong> We are not owned by, affiliated with, or endorsed by PGCL or the central management of The Centaurus Mall. We are authorised, independent hosts operating exclusively within the specific units we manage under our respective lease agreements.',
  },
  {
    id: 'a4',
    type: 'stats',
    stats: [
      { number: '10', label: 'Luxury Apartments' },
      { number: '5★', label: 'Guest Experience' },
      { number: '100%', label: 'Legal & Authorised' },
    ],
  },
];

async function getAboutSections() {
  try {
    const setting = await prisma.setting.findUnique({ where: { key: 'page_sections_about' } });
    if (setting) return JSON.parse(setting.value);
  } catch {}
  return DEFAULT_SECTIONS;
}

export default async function AboutPage() {
  const sections = await getAboutSections();

  return (
    <div className="bg-stone-50 min-h-screen">
      {/* ── Hero Banner ── */}
      <section className="relative bg-stone-950 text-white py-28 px-4 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg,#d4a017 0,#d4a017 1px,transparent 0,transparent 50%)',
            backgroundSize: '8px 8px',
          }}
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <p className="font-body text-[11px] tracking-[0.4em] uppercase text-gold-400 mb-4">
            Who We Are
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-light leading-tight mb-6">
            About Centaurus<br />
            <span className="italic text-gold-400">Luxury Living</span>
          </h1>
          <p className="font-body text-stone-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            A premium hospitality service delivering five-star residential experiences
            within one of Islamabad&apos;s most iconic landmarks.
          </p>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-16">
        {sections.map((sec: Record<string, unknown>, idx: number) => {
          if (sec.type === 'two-col') {
            return (
              <div key={sec.id as string}>
                {idx > 0 && <div className="border-t border-stone-200 mb-16" />}
                <div className="grid md:grid-cols-5 gap-10 items-start">
                  <div className="md:col-span-2">
                    <span className="font-body text-[10px] tracking-[0.35em] uppercase text-gold-500">
                      {sec.badge as string}
                    </span>
                    <h2 className="font-display text-4xl font-light mt-2 text-stone-900">
                      {sec.title as string}
                    </h2>
                    <div className="mt-4 w-10 h-px bg-gold-400" />
                  </div>
                  <div className="md:col-span-3 space-y-4 font-body text-stone-600 text-base leading-relaxed">
                    {(sec.paragraphs as string[]).map((p, i) => (
                      <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
                    ))}
                  </div>
                </div>
              </div>
            );
          }

          if (sec.type === 'disclaimer') {
            return (
              <div key={sec.id as string} className="rounded-2xl border border-gold-300 bg-gold-100/40 p-8 md:p-10">
                <div className="flex items-start gap-4">
                  <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-gold-400 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20A10 10 0 0012 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-light text-stone-900 mb-3">
                      {sec.title as string}
                    </h3>
                    <p
                      className="font-body text-stone-700 text-sm leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: sec.body as string }}
                    />
                  </div>
                </div>
              </div>
            );
          }

          if (sec.type === 'stats') {
            const stats = sec.stats as { number: string; label: string }[];
            return (
              <div key={sec.id as string} className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white border border-stone-200 rounded-xl p-6 text-center shadow-sm"
                  >
                    <p className="font-display text-4xl text-gold-500">{stat.number}</p>
                    <p className="font-body text-xs uppercase tracking-widest text-stone-500 mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            );
          }

          // Generic text section (custom sections added by admin)
          const badge = sec.badge as string | undefined;
          const title = sec.title as string | undefined;
          const body = sec.body as string | undefined;
          return (
            <div key={sec.id as string}>
              {idx > 0 && <div className="border-t border-stone-200 mb-16" />}
              <div className="space-y-4">
                {badge ? (
                  <span className="font-body text-[10px] tracking-[0.35em] uppercase text-gold-500">
                    {badge}
                  </span>
                ) : null}
                {title ? (
                  <h2 className="font-display text-4xl font-light text-stone-900">{title}</h2>
                ) : null}
                {body ? (
                  <p
                    className="font-body text-stone-600 text-base leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: body }}
                  />
                ) : null}
              </div>
            </div>
          );
        })}

        {/* CTA */}
        <div className="text-center space-y-4">
          <p className="font-body text-stone-500 text-sm">
            Ready to experience Islamabad&apos;s finest short-term accommodation?
          </p>
          <a
            href="/#apartments"
            className="inline-block font-body text-sm tracking-wide px-8 py-3 rounded-full bg-stone-900 text-white hover:bg-stone-800 transition-colors duration-300"
          >
            Browse Apartments
          </a>
        </div>
      </section>
    </div>
  );
}
