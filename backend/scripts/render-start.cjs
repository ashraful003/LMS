// Render free-plan bootstrapping: NEVER bypass or modify RLS.
// Platform-wide queries on protected tables remain restricted until a separately reviewed design exists.
const { PrismaClient } = require('@prisma/client');
const { spawn, spawnSync } = require('node:child_process');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const ownerUrl = process.env.MIGRATION_DATABASE_URL;
const roles = ['proshikhon_app', 'proshikhon_platform'];
const passwords = [process.env.RENDER_APP_DB_PASSWORD, process.env.RENDER_PLATFORM_DB_PASSWORD];
let stage = 'check prerequisites';
function urlFor(role, password) {
  const url = new URL(ownerUrl);
  url.username = role; url.password = password;
  url.searchParams.set('schema', 'public');
  url.searchParams.set('connection_limit', '3');
  return url.toString();
}
async function main() {
  if (!ownerUrl || passwords.some(p => !p || !/^[0-9a-f]{64}$/.test(p))) throw new Error('Missing bootstrap environment');
  const owner = new PrismaClient({ datasourceUrl: ownerUrl });
  const [appUrl, platformUrl] = roles.map((role, i) => urlFor(role, passwords[i]));
  const env = { ...process.env, DATABASE_URL: appUrl, PLATFORM_DATABASE_URL: platformUrl };
  try {
    for (const [index, role] of roles.entries()) {
      stage = 'ensure restricted runtime role ' + role;
      const exists = await owner.$queryRaw`SELECT 1 FROM pg_roles WHERE rolname = ${role}::name`;
      if (exists.length === 0) {
        // Fixed role identifiers and a validated hexadecimal secret; no user-provided SQL.
        await owner.$executeRawUnsafe('CREATE ROLE ' + role + " LOGIN NOINHERIT NOCREATEROLE NOCREATEDB PASSWORD '" + passwords[index] + "'");
      }
      const flags = await owner.$queryRaw`SELECT rolcanlogin, rolsuper, rolcreaterole, rolcreatedb, rolbypassrls, rolreplication, rolinherit FROM pg_roles WHERE rolname = ${role}::name`;
      const r = flags[0];
      if (!r || !r.rolcanlogin || r.rolsuper || r.rolcreaterole || r.rolcreatedb || r.rolbypassrls || r.rolreplication || r.rolinherit) throw new Error('Unexpected role privileges');
      const memberships = await owner.$queryRaw`SELECT count(*)::int AS n FROM pg_auth_members m JOIN pg_roles r ON r.oid=m.member WHERE r.rolname=${role}::name`;
      if (memberships[0].n !== 0) throw new Error('Unexpected role membership');
    }
    stage = 'run existing Prisma migrations';
    const migration = spawnSync(process.execPath, [require.resolve('prisma/build/index.js'), 'migrate', 'deploy'], { cwd: root, env, stdio: 'inherit' });
    if (migration.status !== 0) throw new Error('Migration failed');
    stage = 'verify forced tenant isolation';
    const protectedTables = await owner.$queryRaw`SELECT c.relname::text AS name, c.relforcerowsecurity AS forced FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public' AND c.relkind IN ('r','p') AND c.relrowsecurity`;
    if (protectedTables.length < 19 || protectedTables.some(t => !t.forced)) throw new Error('Expected FORCE RLS protections missing');
    // Do not modify any RLS policy or grant new cross-tenant access.
    for (const [i, url] of [appUrl, platformUrl].entries()) {
      const db = new PrismaClient({ datasourceUrl: url });
      try {
        const who = await db.$queryRaw`SELECT current_user::text AS role`;
        if (who[0].role !== roles[i]) throw new Error('Incorrect runtime role');
        for (const table of protectedTables) {
          const active = await db.$queryRaw`SELECT row_security_active(${'public.' + table.name}::regclass) AS active`;
          if (!active[0].active) throw new Error('RLS is not active on runtime connection');
        }
      } finally { await db.$disconnect(); }
    }
    // The separate Next.js service may only create/use its own web schema.
    // No grants, memberships, ownership or RLS settings for public backend tables are changed.
    const webPassword = process.env.RENDER_WEB_DB_PASSWORD;
    if (webPassword) {
      stage = 'prepare isolated website database role';
      if (!/^[0-9a-f]{64}$/.test(webPassword)) throw new Error('Invalid web role password');
      const existing = await owner.$queryRaw`SELECT 1 FROM pg_roles WHERE rolname='proshikhon_web'`;
      if (!existing.length) {
        await owner.$executeRawUnsafe("CREATE ROLE proshikhon_web LOGIN NOINHERIT NOCREATEROLE NOCREATEDB NOBYPASSRLS PASSWORD '" + webPassword + "'");
      }
      const flags = await owner.$queryRaw`SELECT rolcanlogin, rolsuper, rolcreaterole, rolcreatedb, rolbypassrls, rolreplication, rolinherit FROM pg_roles WHERE rolname='proshikhon_web'`;
      const w = flags[0];
      if (!w?.rolcanlogin || w.rolsuper || w.rolcreaterole || w.rolcreatedb || w.rolbypassrls || w.rolreplication || w.rolinherit) throw new Error('Unexpected web role privileges');
      const memberships = await owner.$queryRaw`SELECT count(*)::int AS n FROM pg_auth_members m JOIN pg_roles r ON r.oid=m.member WHERE r.rolname='proshikhon_web'`;
      if (memberships[0].n) throw new Error('Unexpected web role membership');
      const forbidden = await owner.$queryRaw`SELECT count(*)::int AS n FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public' AND c.relkind IN ('r','p') AND has_table_privilege('proshikhon_web',c.oid,'SELECT, INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER')`;
      if (forbidden[0].n) throw new Error('Website role must not access backend tables');
      const publicCreate = await owner.$queryRaw`SELECT has_schema_privilege('proshikhon_web','public','CREATE') AS allowed`;
      if (publicCreate[0].allowed) throw new Error('Website role must not create backend objects');
      await owner.$executeRawUnsafe('CREATE SCHEMA IF NOT EXISTS web');
      await owner.$executeRawUnsafe('GRANT USAGE, CREATE ON SCHEMA web TO proshikhon_web');
      const web = new PrismaClient({ datasourceUrl: urlFor('proshikhon_web', webPassword) });
      try {
        const identity = await web.$queryRaw`SELECT current_user::text AS role, has_schema_privilege(current_user,'web','CREATE') AS allowed`;
        if (identity[0].role !== 'proshikhon_web' || !identity[0].allowed) throw new Error('Website role verification failed');
      } finally { await web.$disconnect(); }
      console.log('Website role verified: isolated web schema access only.');
    }
    console.log('Existing migrations applied; both runtime roles are subject to FORCE RLS.');
  } finally { await owner.$disconnect(); }
  stage = 'start API';
  env.MIGRATION_DATABASE_URL = appUrl;
  env.APP_URL = process.env.RENDER_EXTERNAL_URL || process.env.APP_URL;
  delete env.RENDER_APP_DB_PASSWORD;
  delete env.RENDER_PLATFORM_DB_PASSWORD;
  delete env.RENDER_WEB_DB_PASSWORD;
  const child = spawn(process.execPath, ['dist/src/main'], { cwd: root, env, stdio: 'inherit' });
  for (const signal of ['SIGTERM','SIGINT']) process.on(signal, () => child.kill(signal));
  child.on('exit', code => process.exit(code ?? 1));
  child.on('error', () => process.exit(1));
}
main().catch(error => {
  // Never print SQL or connection strings; report safe error metadata only.
  console.error('Render startup failed at: ' + stage + (error?.code ? ' (' + error.code + ')' : ''));
  process.exit(1);
});
