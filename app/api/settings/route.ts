// app/api/settings/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

const SESSION_COOKIE = 'admin_session';
const SESSION_VALUE = 'authenticated';

function isAuthed(req: NextRequest): boolean {
  const cookieHeader = req.headers.get('cookie') ?? '';
  const cookies = Object.fromEntries(
    cookieHeader
      .split(';')
      .filter(Boolean)
      .map((c) => {
        const eqIdx = c.indexOf('=');
        const k = c.slice(0, eqIdx).trim();
        const v = c.slice(eqIdx + 1).trim();
        return [k, decodeURIComponent(v)];
      })
  );
  return cookies[SESSION_COOKIE] === SESSION_VALUE;
}

export async function GET() {
  const settings = await prisma.setting.findMany();
  const map: Record<string, string> = {};
  settings.forEach((s) => (map[s.key] = s.value));
  return NextResponse.json(map);
}

// Support both PUT and PATCH so the client works regardless of method used
async function handleUpdate(req: NextRequest) {
  if (!isAuthed(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();

  const updates = Object.entries(body).map(([key, value]) =>
    prisma.setting.upsert({
      where: { key },
      update: { value: typeof value === 'string' ? value : JSON.stringify(value) },
      create: { key, value: typeof value === 'string' ? value : JSON.stringify(value) },
    })
  );

  await Promise.all(updates);

  // Revalidate homepage so hero slider updates immediately
  revalidatePath('/');

  return NextResponse.json({ ok: true });
}

export async function PUT(req: NextRequest) {
  return handleUpdate(req);
}

// Also export PATCH in case any client uses it
export async function PATCH(req: NextRequest) {
  return handleUpdate(req);
}
