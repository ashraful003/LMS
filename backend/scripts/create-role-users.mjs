// Creates one account for each role the website has (platform admin, organization admin, trainer, learner) in the
// database that PLATFORM_DATABASE_URL names, with passwords you type. Run it on your own computer, in a terminal.
//
//   $env:PLATFORM_DATABASE_URL = 'postgresql://<platform role>:<password>@<host>:<port>/<database>'
//   node scripts/create-role-users.mjs
//
// Optional: other e-mail addresses, and a name for the organization the admin, trainer and learner belong to:
//   node scripts/create-role-users.mjs --platform-admin=me@example.com --org-admin=hr@example.com `
//        --trainer=teacher@example.com --learner=student@example.com --organization="My Company"
//
// The database is read from the environment only (never from backend/.env, so that a forgotten variable cannot send
// accounts to the local database). Its host is shown and has to be confirmed unless it is this computer.
// An account that already exists is left exactly as it is: use scripts/set-password.mjs to change its password.
// Passwords are asked twice, are not shown and are kept only as a hash. Nothing but e-mail addresses and roles is printed.
import { createInterface } from 'node:readline/promises';
import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';

const args = Object.fromEntries(
  process.argv
    .slice(2)
    .filter((a) => a.startsWith('--'))
    .map((a) => {
      const [key, ...rest] = a.slice(2).split('=');
      return [key, rest.join('=') || 'true'];
    }),
);

const url = process.env.PLATFORM_DATABASE_URL || process.env.DATABASE_URL;
if (!url) {
  console.error('Set PLATFORM_DATABASE_URL first (see the top of this file).');
  process.exit(1);
}

const orgName = args.organization || 'Acme Corp';
const orgSlug = orgName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'organization';
const accounts = [
  { role: 'platform_admin', label: 'Platform Admin', email: args['platform-admin'] || 'admin@proshikhon.com', fullName: 'Platform Admin', orgScoped: false, superAdmin: true },
  { role: 'org_admin', label: 'Organization Admin', email: args['org-admin'] || 'hr.manager@acmecorp.com', fullName: 'Organization Admin', orgScoped: true, superAdmin: false },
  { role: 'trainer', label: 'Trainer', email: args.trainer || 'ahmad.rahman@example.com', fullName: 'Trainer', orgScoped: true, superAdmin: false },
  { role: 'learner', label: 'Learner', email: args.learner || 'niloy.debnath@example.com', fullName: 'Learner', orgScoped: true, superAdmin: false },
].map((a) => ({ ...a, email: a.email.trim().toLowerCase() }));
for (const a of accounts) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email)) {
    console.error(`"${a.email}" is not an e-mail address.`);
    process.exit(1);
  }
}
if (new Set(accounts.map((a) => a.email)).size !== accounts.length) {
  console.error('The four accounts need four different e-mail addresses.');
  process.exit(1);
}

function askHidden(question) {
  const { stdin, stdout } = process;
  if (!stdin.isTTY) throw new Error('Run this in a terminal: it has to ask for passwords.');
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

// NEW_PASSWORD (one value for every account) exists for the automated test of this script; do not use it by hand.
async function newPassword(a) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const first = process.env.NEW_PASSWORD ?? (await askHidden(`Password for ${a.label} ${a.email} (not shown): `));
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
  throw new Error(`No password was chosen for ${a.email}.`);
}

const where = new URL(url);
const local = ['localhost', '127.0.0.1', '::1', '[::1]'].includes(where.hostname);
console.log(`database: ${where.hostname}:${where.port || 5432}${where.pathname}`);
if (!local && args.yes !== 'true') {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = (await rl.question(`Create these accounts on ${where.hostname}? Type yes to continue: `)).trim().toLowerCase();
  rl.close();
  if (answer !== 'yes') {
    console.log('Nothing was changed.');
    process.exit(0);
  }
}

const db = new PrismaClient({ datasources: { db: { url } } });
const rounds = Number(process.env.BCRYPT_SALT_ROUNDS) || 12;
const roleRows = [
  { name: 'platform_admin', label: 'Platform Admin', description: 'Super Administrator with global access' },
  { name: 'org_admin', label: 'Organization Admin', description: 'Admin for an organization tenant' },
  { name: 'hr_manager', label: 'HR/L&D Manager', description: 'HR and Learning & Development manager' },
  { name: 'trainer', label: 'Trainer / Instructor', description: 'Course author and instructor' },
  { name: 'learner', label: 'Learner / Student', description: 'Learner taking courses' },
];

let failed = 0;
try {
  const roleId = {};
  for (const r of roleRows) {
    roleId[r.name] = (await db.role.upsert({ where: { name: r.name }, update: {}, create: r })).id;
  }
  const org = await db.organization.upsert({
    where: { slug: orgSlug },
    update: {},
    create: { name: orgName, slug: orgSlug, plan: 'Enterprise', maxSeats: 1000, contactEmail: accounts.find((a) => a.role === 'org_admin').email },
  });

  for (const a of accounts) {
    const existing = await db.user.findUnique({ where: { email: a.email }, select: { id: true } });
    if (existing) {
      console.log(`${a.role.padEnd(15)} ${a.email}: already exists, left as it is`);
      continue;
    }
    const passwordHash = await bcrypt.hash(await newPassword(a), rounds);
    await db.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: { email: a.email, passwordHash, fullName: a.fullName, isSuperAdmin: a.superAdmin, emailVerified: true, mustChangePassword: false },
      });
      await tx.userRole.create({ data: { userId: user.id, roleId: roleId[a.role], organizationId: a.orgScoped ? org.id : null } });
      if (a.orgScoped) await tx.organizationMembership.create({ data: { organizationId: org.id, userId: user.id, role: a.role } });
      await tx.accountSetting.create({ data: { userId: user.id, language: 'en', timezone: 'Asia/Dhaka', theme: 'light', emailNotifications: true } });
    });
    console.log(`${a.role.padEnd(15)} ${a.email}: created`);
  }
  console.log(`\nOrganization for the admin, trainer and learner: ${orgName} (${orgSlug}).`);
  console.log('Sign in on the website with these e-mail addresses and the passwords you just typed.');
} catch (e) {
  console.error(`FAILED: ${String(e.message).replace(/postgres(ql)?:\/\/\S+/g, '<url>').split('\n').slice(-3).join(' ')}`);
  failed++;
} finally {
  await db.$disconnect();
}
process.exit(failed ? 1 : 0);
