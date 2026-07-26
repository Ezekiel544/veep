import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { deleteSession } from '@/lib/auth';

export async function POST(request: Request) {
  await deleteSession(cookies());
  return NextResponse.redirect(new URL('/', request.url), { status: 303 });
}
