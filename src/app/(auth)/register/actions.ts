'use server';

import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { hashPassword, createSession, setSessionCookie } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export type RegisterState = { error?: string };

// Step 1: validate the account details before letting the wizard advance.
export async function checkAccountDetails(formData: FormData): Promise<RegisterState> {
  const email = formData.get('email')?.toString().trim().toLowerCase() ?? '';
  const name = formData.get('name')?.toString().trim() ?? '';
  const password = formData.get('password')?.toString() ?? '';

  if (!email || !name || !password) return { error: 'All fields required.' };
  if (password.length < 8) return { error: 'Password must be at least 8 characters.' };

  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return { error: 'An account with this email already exists.' };

  return {};
}

// Saves an uploaded CV to disk under public/uploads/cvs and returns its
// public URL, or null if no file was provided. This is a local-disk stand-in
// for the Cloud Storage upload described in the architecture docs — swap
// this out for a Cloud Storage write later without touching the caller.
async function saveCv(file: File | null): Promise<string | null> {
  if (!file || file.size === 0) return null;

  const bytes = Buffer.from(await file.arrayBuffer());
  const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'cvs');
  await mkdir(uploadDir, { recursive: true });

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filename = `${Date.now()}-${safeName}`;
  await writeFile(path.join(uploadDir, filename), bytes);

  return `/uploads/cvs/${filename}`;
}

// Step 3: create the account. Carries the step-1 fields forward as hidden
// inputs so the final submission has everything it needs in one place.
export async function completeRegistration(formData: FormData): Promise<RegisterState> {
  const email = formData.get('email')?.toString().trim().toLowerCase() ?? '';
  const name = formData.get('name')?.toString().trim() ?? '';
  const password = formData.get('password')?.toString() ?? '';
  const skills =
    formData
      .get('skills')
      ?.toString()
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean) ?? [];
  const certifications =
    formData
      .get('certifications')
      ?.toString()
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean) ?? [];

  if (!email || !name || !password) return { error: 'Missing required fields.' };

  try {
    const cvFile = formData.get('cv');
    const cvUrl = await saveCv(cvFile instanceof File ? cvFile : null);

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: { email, name, passwordHash, role: 'CANDIDATE', status: 'PENDING', skills, certifications, cvUrl },
    });
    await prisma.notification.create({
      data: {
        userId: user.id,
        title: 'Application received',
        message:
          'Your application has been submitted. Our team will review your credentials within 2-3 working days. You will receive an email with your decision.',
        type: 'INFO',
      },
    });
    const token = await createSession(user.id);
    setSessionCookie(cookies(), token);
  } catch (e: any) {
    if (e?.code === 'P2002') return { error: 'An account with this email already exists.' };
    return { error: 'Something went wrong. Please try again.' };
  }

  redirect('/dashboard');
}