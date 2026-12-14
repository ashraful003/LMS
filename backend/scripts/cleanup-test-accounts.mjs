// Removes the throwaway accounts that the end-to-end scripts create (antiskip-test-*@example.com).
import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient({ datasources: { db: { url: process.env.PLATFORM_DATABASE_URL } } });
const { count } = await db.user.deleteMany({
  where: { email: { startsWith: 'antiskip-test-', endsWith: '@example.com' } },
});
console.log(`removed ${count} test account(s)`);
await db.$disconnect();
