import bcrypt from 'bcryptjs';
import type { cookies as nextCookies } from 'next/headers';
import { prisma } from './prisma';

// Type of the cookies() store from next/headers, usable in Server Actions
// and Route Handlers (where .set/.delete are permitted).
type CookieStore = ReturnType<typeof nextCookies>;

export const hashPassword = (pw: string) => bcrypt.hash(pw, 10);
export const verifyPassword = (pw: string, hash: string) => bcrypt.compare(pw, hash);

export async function createSession(userId: string) {
  const token = crypto.randomUUID() + '-' + crypto.randomUUID();
  await prisma.session.create({
    data: { userId, token, expiresAt: new Date(Date.now() + 7 * 86400000) },
  });
  return token;
}

export async function getSessionUser(cookieStore: CookieStore) {
  const token = cookieStore.get('session')?.value;
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: { include: { department: true, employer: true, company: true } } },
  });

  if (!session || session.expiresAt < new Date()) {
    if (session) await prisma.session.delete({ where: { token } }).catch(() => {});
    return null;
  }
  return session.user;
}

export async function deleteSession(cookieStore: CookieStore) {
  const token = cookieStore.get('session')?.value;
  if (token) {
    await prisma.session.deleteMany({ where: { token } }).catch(() => {});
    cookieStore.delete('session');
  }
}

export function setSessionCookie(cookieStore: CookieStore, token: string) {
  cookieStore.set('session', token, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    secure: process.env.NODE_ENV === 'production',
  });
}
