// prisma/seed.js
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  // Seed default settings
  await prisma.setting.upsert({
    where: { key: 'hero' },
    update: {},
    create: {
      key: 'hero',
      value: JSON.stringify([]),
    },
  });

  await prisma.setting.upsert({
    where: { key: 'contact_phone' },
    update: {},
    create: {
      key: 'contact_phone',
      value: '+92 313 5793832',
    },
  });

  await prisma.setting.upsert({
    where: { key: 'contact_email' },
    update: {},
    create: {
      key: 'contact_email',
      value: 'centaurusluxuryliving@gmail.com',
    },
  });

  console.log('✅ Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
