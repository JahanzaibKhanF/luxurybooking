// app/api/page-sections/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAuthenticated } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

// GET: fetch sections for a given page (?page=terms | ?page=about)
export async function GET(req: NextRequest) {
  const page = req.nextUrl.searchParams.get('page');
  if (!page) return NextResponse.json({ error: 'page param required' }, { status: 400 });

  const setting = await prisma.setting.findUnique({ where: { key: `page_sections_${page}` } });
  const sections = setting ? JSON.parse(setting.value) : null;
  return NextResponse.json({ sections });
}

// PUT: save sections for a given page
export async function PUT(req: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { page, sections } = body;

  if (!page || !sections) {
    return NextResponse.json({ error: 'page and sections required' }, { status: 400 });
  }

  await prisma.setting.upsert({
    where: { key: `page_sections_${page}` },
    update: { value: JSON.stringify(sections) },
    create: { key: `page_sections_${page}`, value: JSON.stringify(sections) },
  });

  revalidatePath(`/${page === 'terms' ? 'terms' : page === 'privacy' ? 'privacy' : 'about'}`);
  return NextResponse.json({ ok: true });
}
