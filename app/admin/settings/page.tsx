// app/admin/settings/page.tsx
import { isAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import SettingsForm from '@/components/admin/SettingsForm';

export default async function SettingsPage() {
  if (!isAuthenticated()) redirect('/admin/login');

  const [
    heroSetting,
    phoneSetting,
    emailSetting,
    termsSetting,
    headingSetting,
    subtextSetting,
    badgeSetting,
  ] = await Promise.all([
    prisma.setting.findUnique({ where: { key: 'hero' } }),
    prisma.setting.findUnique({ where: { key: 'contact_phone' } }),
    prisma.setting.findUnique({ where: { key: 'contact_email' } }),
    prisma.setting.findUnique({ where: { key: 'terms_and_conditions' } }),
    prisma.setting.findUnique({ where: { key: 'home_heading' } }),
    prisma.setting.findUnique({ where: { key: 'home_subtext' } }),
    prisma.setting.findUnique({ where: { key: 'home_badge' } }),
  ]);

  const heroImages: Array<{ url: string; publicId: string }> = heroSetting
    ? JSON.parse(heroSetting.value)
    : [];

  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-stone-900 mb-1">Settings</h1>
        <p className="font-body text-stone-500 text-sm">
          Manage homepage text, hero images, contact information, and booking terms.
        </p>
      </div>
      <SettingsForm
        heroImages={heroImages}
        phone={phoneSetting?.value ?? ''}
        email={emailSetting?.value ?? ''}
        terms={termsSetting?.value ?? ''}
        homeHeading={headingSetting?.value ?? 'Centaurus Luxury Living'}
        homeSubtext={subtextSetting?.value ?? 'Each apartment at Centaurus has been thoughtfully appointed to deliver an unparalleled experience of comfort and elegance.'}
        homeBadge={badgeSetting?.value ?? 'Our Collection'}
      />
    </div>
  );
}
