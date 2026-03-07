import { PrismaClient } from '@prisma/client';

// Prisma automatically looks for DATABASE_URL in the environment
const prisma = new PrismaClient({
  log: ['error', 'warn'],
});

export default prisma;
