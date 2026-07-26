import { PrismaClient } from '@prisma/client';

const g = globalThis as unknown as { prisma: PrismaClient };

export const prisma: PrismaClient =
  g.prisma ??
  (() => {
    try {
      return new PrismaClient({ log: ['error'] });
    } catch {
      // Build-time fallback (e.g. no DATABASE_URL yet during `next build`)
      return {} as PrismaClient;
    }
  })();

if (process.env.NODE_ENV !== 'production') g.prisma = prisma;
