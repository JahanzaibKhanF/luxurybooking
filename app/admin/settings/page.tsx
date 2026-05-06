// app/admin/settings/page.tsx
import { isAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import SettingsForm from '@/components/admin/SettingsForm';

export default async function SettingsPage() {
  if (!isAuthenticated()) redirect('/admin/login');

  const [heroSetting, phoneSetting, emailSetting] = await Promise.all([
    prisma.setting.findUnique({ where: { key: 'hero' } }),
    prisma.setting.findUnique({ where: { key: 'contact_phone' } }),
    prisma.setting.findUnique({ where: { key: 'contact_email' } }),
  ]);

  const heroImages: Array<{ url: string; publicId: string }> = heroSetting
    ? JSON.parse(heroSetting.value)
    : [];

  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="font-display text-3xl text-stone-900 mb-1">Settings</h1>
        <p className="font-body text-stone-500 text-sm">
          Manage hero images and contact information.
        </p>
      </div>
      <SettingsForm
        heroImages={heroImages}
        phone={phoneSetting?.value ?? ''}
        email={emailSetting?.value ?? ''}
      />
    </div>
  );
}
