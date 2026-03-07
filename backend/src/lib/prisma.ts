import { PrismaClient } from '@prisma/client';

const dbUrl = process.env.VERCEL ? 'file:/tmp/dev.db' : (process.env.DATABASE_URL || 'file:./dev.db');

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: dbUrl,
    },
  },
  log: ['error', 'warn'],
});

export default prisma;
