// Prepares a Supabase project's database for this system, and checks it afterwards. Run it on your own computer.
//
//   $env:SUPABASE_ADMIN_URL = 'postgresql://postgres.<project ref>:<database password>@<pooler host>:5432/postgres'
//   node scripts/supabase-setup.mjs            1. before the data is loaded: roles, schema "web", locked-down public schema
//   node scripts/supabase-setup.mjs --check    2. after the restore: removes Supabase's open grants again and verifies
//
// SUPABASE_ADMIN_URL is the "postgres" user's connection from the Supabase dashboard (Connect → Session pooler, or the
// Direct connection). It is read from the environment only (never from a file) and never printed. Step 1 prints the
// connection settings for the four project roles ONCE, with new random passwords: copy them into Vercel at once.
// Running step 1 again keeps the roles that exist; --reset-passwords gives them new passwords (and prints them).
//
// Nothing here changes data. The script only talks to the database named in SUPABASE_ADMIN_URL.
import { randomBytes } from 'node:crypto';
import { PrismaClient } from '@prisma/client';

const adminUrl = process.env.SUPABASE_ADMIN_URL;
const check = process.argv.includes('--check');
const reset = process.argv.includes('--reset-passwords');
if (!adminUrl) {
  console.error('Set SUPABASE_ADMIN_URL first (see the top of this file).');
  process.exit(1);
}

const url = new URL(adminUrl);
const database = decodeURIComponent(url.pathname.replace(/^\//, '')) || 'postgres';
// Through Supabase's pooler a user is "<role>.<project ref>"; the direct host takes the plain role name
const suffix = url.username.includes('.') ? url.username.slice(url.username.indexOf('.')) : '';
const pooler = /pooler\.supabase\.com$/.test(url.hostname);
const quote = (name) => `"${name.replace(/"/g, '""')}"`;
const prisma = new PrismaClient({ datasourceUrl: adminUrl });
const q = (sql, ...params) => prisma.$queryRawUnsafe(sql, ...params);
const run = (sql) => prisma.$executeRawUnsafe(sql);

const roles = [
  { name: 'proshikhon_owner', extra: 'NOBYPASSRLS' },
  { name: 'proshikhon_app', extra: 'NOBYPASSRLS' },
  { name: 'proshikhon_platform', extra: 'BYPASSRLS' },
  { name: 'proshikhon_web', extra: 'NOBYPASSRLS' },
];

async function exposedRoles() {
  const rows = await q(`SELECT rolname FROM pg_roles WHERE rolname IN ('anon', 'authenticated')`);
  return rows.map((r) => r.rolname);
}

/** Supabase hands "anon" and "authenticated" (the roles behind its public REST API) rights on the public schema. */
async function lockDownPublic() {
  const open = await exposedRoles();
  if (!open.length) return;
  const list = open.map(quote).join(', ');
  await run(`REVOKE ALL ON SCHEMA public FROM ${list}`);
  await run(`REVOKE ALL ON ALL TABLES IN SCHEMA public FROM ${list}`);
  await run(`REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM ${list}`);
  await run(`REVOKE ALL ON ALL FUNCTIONS IN SCHEMA public FROM ${list}`);
  await run(`ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM ${list}`);
  await run(`ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON SEQUENCES FROM ${list}`);
  await run(`ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON FUNCTIONS FROM ${list}`);
}

async function setup() {
  const passwords = {};
  const warnings = [];
  for (const { name, extra } of roles) {
    const exists = (await q(`SELECT 1 FROM pg_roles WHERE rolname = $1`, name)).length > 0;
    if (exists && !reset) continue;
    const password = randomBytes(24).toString('hex');
    try {
      // an existing role only gets a new password: a managed host's admin may not touch its other attributes
      if (exists) await run(`ALTER ROLE ${name} PASSWORD '${password}'`);
      else await run(`CREATE ROLE ${name} LOGIN NOSUPERUSER ${extra} PASSWORD '${password}'`);
    } catch (error) {
      if (exists || extra !== 'BYPASSRLS') throw error;
      // The platform role reads across organizations; without BYPASSRLS those reports are limited to one tenant at a time
      warnings.push(`${name}: this project would not give it BYPASSRLS (${String(error.message).split('\n').pop()}); platform-wide reports will be limited`);
      await run(`CREATE ROLE ${name} LOGIN NOSUPERUSER NOBYPASSRLS PASSWORD '${password}'`);
    }
    passwords[name] = password;
  }

  const me = (await q(`SELECT current_user AS u`))[0].u;
  // lets the restore hand the tables to these roles
  await run(`GRANT proshikhon_owner, proshikhon_web TO ${quote(me)}`);
  await run(`GRANT USAGE, CREATE ON SCHEMA public TO proshikhon_owner`);
  // only a convenience for the website role (it creates nothing outside its own schema); a managed host may refuse it
  await run(`GRANT CONNECT, CREATE ON DATABASE ${quote(database)} TO proshikhon_web`).catch((error) =>
    warnings.push(`could not grant proshikhon_web rights on the database (${String(error.message).split('\n').pop()}); not needed unless the website cannot start`),
  );
  await run(`ALTER ROLE proshikhon_web SET search_path = web`);
  await run(`CREATE SCHEMA IF NOT EXISTS web AUTHORIZATION proshikhon_web`);
  await lockDownPublic();

  const user = (role) => `${role}${suffix}`;
  const host = url.hostname;
  const sslNote = 'sslmode=require&uselibpqcompat=true';
  console.log('\nThe database is ready for the data. Role passwords are shown ONCE; put these into Vercel now.\n');
  const have = (name) => passwords[name] ?? '<existing password: use --reset-passwords to get a new one>';
  console.log('-- API project (backend) -- Environment Variables');
  if (pooler) {
    console.log(`DATABASE_URL           = postgresql://${user('proshikhon_app')}:${have('proshikhon_app')}@${host}:6543/${database}?pgbouncer=true&connection_limit=1`);
    console.log(`PLATFORM_DATABASE_URL  = postgresql://${user('proshikhon_platform')}:${have('proshikhon_platform')}@${host}:6543/${database}?pgbouncer=true&connection_limit=1`);
    console.log(`MIGRATION_DATABASE_URL = postgresql://${user('proshikhon_owner')}:${have('proshikhon_owner')}@${host}:5432/${database}`);
  } else {
    console.log('(direct host: it answers on IPv6 only, and Vercel may not reach it; the pooler host from "Connect" is safer)');
    console.log(`DATABASE_URL           = postgresql://proshikhon_app:${have('proshikhon_app')}@${host}:${url.port || 5432}/${database}?connection_limit=1`);
    console.log(`PLATFORM_DATABASE_URL  = postgresql://proshikhon_platform:${have('proshikhon_platform')}@${host}:${url.port || 5432}/${database}?connection_limit=1`);
    console.log(`MIGRATION_DATABASE_URL = postgresql://proshikhon_owner:${have('proshikhon_owner')}@${host}:${url.port || 5432}/${database}`);
  }
  console.log('\n-- Website project (web) -- Environment Variables');
  const webPort = pooler ? 5432 : url.port || 5432; // the pooler's session mode, never its transaction mode (6543)
  console.log(`WEB_DATABASE_URL       = postgresql://${user('proshikhon_web')}:${have('proshikhon_web')}@${host}:${webPort}/${database}?${sslNote}`);
  console.log('\nFor psql / pg_restore as the owner or admin, add ?sslmode=require to the connection.');
  for (const w of warnings) console.log(`\nNOTE ${w}`);
  console.log('\nNext: restore the dump (docs/DEPLOYMENT.md, step 1), then run this script again with --check.');
}

async function verify() {
  await lockDownPublic();
  let problems = 0;
  const say = (ok, text) => {
    if (!ok) problems++;
    console.log(`${ok ? 'ok     ' : 'PROBLEM'} ${text}`);
  };
  const flags = await q(`SELECT rolname, rolcanlogin, rolsuper, rolbypassrls FROM pg_roles WHERE rolname LIKE 'proshikhon\\_%' ORDER BY 1`);
  const byName = Object.fromEntries(flags.map((r) => [r.rolname, r]));
  for (const { name } of roles) say(!!byName[name]?.rolcanlogin && !byName[name].rolsuper, `role ${name} exists and can log in`);
  say(byName.proshikhon_app?.rolbypassrls === false && byName.proshikhon_web?.rolbypassrls === false && byName.proshikhon_owner?.rolbypassrls === false, 'only the platform role may bypass row security');
  say(byName.proshikhon_platform?.rolbypassrls === true, 'the platform role bypasses row security (platform-wide reports work)');

  const pub = (await q(`SELECT count(*)::int AS n FROM pg_tables WHERE schemaname = 'public'`))[0].n;
  const web = (await q(`SELECT count(*)::int AS n FROM pg_tables WHERE schemaname = 'web'`))[0].n;
  say(pub >= 50, `public schema holds ${pub} tables (expected 56)`);
  say(web >= 30, `schema web holds ${web} tables (expected 43)`);
  const forced = (await q(`SELECT count(*)::int AS n FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace WHERE n.nspname = 'public' AND c.relkind IN ('r','p') AND c.relrowsecurity AND c.relforcerowsecurity`))[0].n;
  say(forced >= 19, `${forced} tables keep forced row-level security (expected 19)`);
  const owners = await q(`SELECT DISTINCT tableowner FROM pg_tables WHERE schemaname IN ('public', 'web') ORDER BY 1`);
  say(owners.map((o) => o.tableowner).join(',') === 'proshikhon_owner,proshikhon_web', `tables are owned by ${owners.map((o) => o.tableowner).join(', ')} (expected proshikhon_owner, proshikhon_web)`);
  const open = await exposedRoles();
  if (open.length) {
    const grants = (await q(`SELECT count(*)::int AS n FROM information_schema.role_table_grants WHERE table_schema = 'public' AND grantee::text = ANY($1::text[])`, open))[0].n;
    say(grants === 0, `Supabase's public REST roles (${open.join(', ')}) have no rights on the tables (${grants} left)`);
  }
  const users = pub ? (await q(`SELECT count(*)::int AS n FROM public.users`).catch(() => [{ n: -1 }]))[0].n : -1;
  say(users > 0, users > 0 ? `${users} user accounts are loaded` : 'no user accounts yet: restore the dump, then run scripts/set-password.mjs --demo');
  console.log(problems ? `\n${problems} problem(s) above.` : '\nAll checks passed.');
  process.exitCode = problems ? 1 : 0;
}

try {
  if (check) await verify();
  else await setup();
} catch (error) {
  // never print the connection string
  console.error(`Stopped: ${String(error.message).replace(/postgres(ql)?:\/\/\S+/g, '<url>').split('\n').slice(-3).join(' ')}`);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
