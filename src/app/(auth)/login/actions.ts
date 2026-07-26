'use server';

import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { verifyPassword, createSession, setSessionCookie } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export type LoginState = { error?: string };

export async function loginAction(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  const email = formData.get('email')?.toString().trim().toLowerCase() ?? '';
  const password = formData.get('password')?.toString() ?? '';

  if (!email || !password) return { error: 'Email and password required.' };

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return { error: 'Invalid email or password.' };

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) return { error: 'Invalid email or password.' };

  const token = await createSession(user.id);
  setSessionCookie(cookies(), token);

  redirect(user.role === 'ADMIN' ? '/admin' : user.role === 'EMPLOYER' ? '/employer' : '/dashboard');
}
