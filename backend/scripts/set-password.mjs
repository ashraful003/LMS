// Sets a new password for accounts and signs them out everywhere. Use it on a database that will be reachable from the
// internet: the demo accounts of the seed data (learner, trainer, HR, platform admin) share a password that is written
// in the public source code.
//
//   node scripts/set-password.mjs --demo                 the four demo accounts, one password each, asked one by one
//   node scripts/set-password.mjs a@x.com b@y.com        the accounts named
//
// The database is PLATFORM_DATABASE_URL from backend/.env, or from the environment when that is set (a hosted
// database: PLATFORM_DATABASE_URL='postgresql://…' node scripts/set-password.mjs --demo). The password is asked twice,
// is not shown, and is not kept anywhere except as a hash in the database.
import 'dotenv/config';
import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';

const demo = ['niloy.debnath@example.com', 'ahmad.rahman@example.com', 'hr.manager@acmecorp.com', 'admin@proshikhon.com'];
const args = process.argv.slice(2);
const emails = (args.includes('--demo') ? demo : args).map((e) => e.trim().toLowerCase()).filter(Boolean);
if (!emails.length) {
  console.error('Give --demo or one or more e-mail addresses.');
  process.exit(1);
}
const url = process.env.PLATFORM_DATABASE_URL || process.env.DATABASE_URL;
if (!url) {
  console.error('PLATFORM_DATABASE_URL is not set.');
  process.exit(1);
}

function askHidden(question) {
  const { stdin, stdout } = process;
  if (!stdin.isTTY) throw new Error('Run this in a terminal: it has to ask for a password.');
  return new Promise((done, cancel) => {
    let value = '';
    const finish = () => {
      stdin.off('data', read);
      stdin.setRawMode(false);
      stdin.pause();
      stdout.write('\n');
    };
    const read = (chunk) => {
      for (const ch of chunk) {
        if (ch === '\r' || ch === '\n') {
          finish();
          return done(value);
        }
        if (ch === '\u0003') {
          finish();
          return cancel(new Error('Cancelled.'));
        }
        if (ch === '\b' || ch === '\u007f') value = value.slice(0, -1);
        else value += ch;
      }
    };
    stdout.write(question);
    stdin.setEncoding('utf8');
    stdin.setRawMode(true);
    stdin.on('data', read);
    stdin.resume();
  });
}

const rules = (password) =>
  password.length < 12
    ? 'at least 12 characters'
    : password === 'Demo@1234'
      ? 'not the demo password'
      : /[a-z]/.test(password) && /[A-Z]/.test(password) && /\d/.test(password)
        ? ''
        : 'upper case, lower case and a digit';

async function newPassword(email) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const first = process.env.NEW_PASSWORD ?? (await askHidden(`New password for ${email} (not shown): `));
    const problem = rules(first);
    if (problem) {
      console.log(`Not accepted: ${problem}.`);
      if (process.env.NEW_PASSWORD) break;
      continue;
    }
    const again = process.env.NEW_PASSWORD ?? (await askHidden('Again: '));
    if (first === again) return first;
    console.log('The two did not match.');
    if (process.env.NEW_PASSWORD) break;
  }
  throw new Error(`No password was set for ${email}.`);
}

const db = new PrismaClient({ datasources: { db: { url } } });
const rounds = Number(process.env.BCRYPT_SALT_ROUNDS) || 12;
let failed = 0;
try {
  const where = new URL(url);
  console.log(`database: ${where.hostname}:${where.port || 5432}${where.pathname}`);
  for (const email of emails) {
    const user = await db.user.findUnique({ where: { email }, select: { id: true } });
    if (!user) {
      console.log(`${email}: no such account`);
      failed++;
      continue;
    }
    const passwordHash = await bcrypt.hash(await newPassword(email), rounds);
    await db.user.update({ where: { id: user.id }, data: { passwordHash, mustChangePassword: false } });
    await db.session.updateMany({ where: { userId: user.id }, data: { isRevoked: true } });
    await db.refreshToken.deleteMany({ where: { userId: user.id } });
    console.log(`${email}: password changed, signed out everywhere`);
  }
} catch (e) {
  console.error(`FAILED: ${e.message}`);
  failed++;
} finally {
  await db.$disconnect();
}
process.exit(failed ? 1 : 0);
