// Runs PostgreSQL for the website, on a worker thread, so that the website's data layer can keep calling
// the database synchronously (it was written for node:sqlite).
//
// The main thread posts a request and sleeps on a shared flag (Atomics.wait); this thread runs the query on ONE
// connection (like SQLite's single file connection, so BEGIN / COMMIT around several calls work) and wakes the
// main thread when the answer is in the message port. See src/lib/server/pgDatabase.ts for the other half.
'use strict';
const { parentPort, workerData } = require('node:worker_threads');
const { Client, types } = require('pg');
const { translate, translateScript, transactionControl } = require('./translate.cjs');

// SQLite integers are 64-bit and come back as numbers; do the same (epoch milliseconds, COUNT, SUM, AVG)
types.setTypeParser(20, (value) => Number(value));
types.setTypeParser(1700, (value) => Number(value));

const { sab, port, url, schema } = workerData;
const flag = new Int32Array(sab);

let client;
let inTransaction = false;
const primaryKeys = new Map();
const identityTables = new Set();

const catalog = {
  primaryKey: (table) => primaryKeys.get(table),
  identity: (table) => identityTables.has(table),
};

async function refreshCatalog() {
  primaryKeys.clear();
  identityTables.clear();
  const keys = await client.query(`
    SELECT tc.table_name AS t, kcu.column_name AS c
    FROM information_schema.table_constraints tc
    JOIN information_schema.key_column_usage kcu
      ON kcu.constraint_name = tc.constraint_name AND kcu.table_schema = tc.table_schema
    WHERE tc.constraint_type = 'PRIMARY KEY' AND tc.table_schema = current_schema()
    ORDER BY tc.table_name, kcu.ordinal_position`);
  for (const { t, c } of keys.rows) primaryKeys.set(t, [...(primaryKeys.get(t) || []), c]);
  const identities = await client.query(`
    SELECT table_name AS t FROM information_schema.columns
    WHERE table_schema = current_schema() AND column_name = 'id' AND is_identity = 'YES'`);
  for (const { t } of identities.rows) identityTables.add(t);
}

/** Says in plain words what a failed connection to a hosted database usually means (the message never holds the URL). */
function explain(error) {
  const code = error && error.code;
  const message = String((error && error.message) || error);
  let hint = '';
  if (['SELF_SIGNED_CERT_IN_CHAIN', 'DEPTH_ZERO_SELF_SIGNED_CERT', 'UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'UNABLE_TO_GET_ISSUER_CERT_LOCALLY', 'CERT_HAS_EXPIRED'].includes(code)) {
    hint = 'the database server\'s TLS certificate is not trusted by Node (Supabase and other hosts sign it with their own authority). In WEB_DATABASE_URL use "?sslmode=require&uselibpqcompat=true" (encrypts without checking the certificate) or give the host\'s root certificate with sslrootcert.';
  } else if (code === 'ENETUNREACH' || code === 'EAFNOSUPPORT') {
    hint = 'the host cannot be reached over the network this server has. Supabase\'s direct host (db.<project>.supabase.co) answers on IPv6 only; use the connection pooler host in session mode (port 5432) instead.';
  } else if (code === 'ENOTFOUND') {
    hint = 'the host name in WEB_DATABASE_URL does not exist.';
  } else if (code === 'ECONNREFUSED' || code === 'ETIMEDOUT') {
    hint = 'nothing answered at the host and port in WEB_DATABASE_URL (wrong port, the database is paused, or its network rules do not let this server in).';
  } else if (code === '28P01' || /password authentication failed/i.test(message)) {
    hint = 'the user name or password in WEB_DATABASE_URL is wrong. Through the Supabase pooler the user name is "<role>.<project reference>".';
  } else if (/tenant or user not found/i.test(message)) {
    hint = 'the pooler does not know this user: through the Supabase pooler the user name is "<role>.<project reference>".';
  }
  if (!hint) return error;
  const explained = new Error(`${message} (${hint})`);
  explained.code = code;
  return explained;
}

async function connect() {
  // No start-up "options": a connection pooler (Supabase, PgBouncer) refuses them. The schema is picked with SET below.
  // Use a session-mode connection: the one connection here carries BEGIN ... COMMIT and the search_path across calls.
  client = new Client({ connectionString: url });
  // PostgreSQL restarted or dropped us while idle: end this worker; the website then opens a new one on its next request
  client.on('error', () => process.exit(1));
  try {
    await client.connect();
  } catch (error) {
    throw explain(error);
  }
  await client.query(`SET search_path TO ${schema}`);
  const schemaExists = await client.query('SELECT 1 FROM pg_namespace WHERE nspname = $1', [schema]);
  if (!schemaExists.rowCount) await client.query(`CREATE SCHEMA IF NOT EXISTS ${schema}`);
  // SQLite's datetime('now') as the website's tables store it: 'YYYY-MM-DD HH:MM:SS' in UTC, as text
  await client.query(`
    CREATE OR REPLACE FUNCTION datetime(text) RETURNS text LANGUAGE sql STABLE AS
    $$ SELECT to_char(now() AT TIME ZONE 'UTC', 'YYYY-MM-DD HH24:MI:SS') $$`);
  await refreshCatalog();
}

/** Inside BEGIN ... COMMIT a failed statement must not poison the transaction, as in SQLite. */
async function guarded(work) {
  if (!inTransaction) return work();
  await client.query('SAVEPOINT stmt');
  try {
    const result = await work();
    await client.query('RELEASE SAVEPOINT stmt');
    return result;
  } catch (error) {
    await client.query('ROLLBACK TO SAVEPOINT stmt');
    await client.query('RELEASE SAVEPOINT stmt');
    throw error;
  }
}

async function exec(sql) {
  const control = transactionControl(sql);
  if (control === 'BEGIN') {
    await client.query('BEGIN');
    inTransaction = true;
    return null;
  }
  if (control) {
    await client.query(control === 'ROLLBACK' ? 'ROLLBACK' : 'COMMIT');
    inTransaction = false;
    return null;
  }
  const text = translateScript(sql);
  if (!text.trim()) return null;
  await guarded(() => client.query(text));
  if (/\b(CREATE|ALTER|DROP)\s+TABLE\b/i.test(text)) await refreshCatalog();
  return null;
}

async function run(kind, sql, params) {
  const { text, returningId } = translate(sql, catalog);
  if (!text) return kind === 'run' ? { changes: 0, lastInsertRowid: 0 } : kind === 'all' ? [] : null;
  const values = params.map((v) => (v === undefined ? null : v));
  const result = await guarded(() => client.query({ text, values }));
  if (kind === 'all') return result.rows;
  if (kind === 'get') return result.rows[0] ?? null;
  return { changes: result.rowCount ?? 0, lastInsertRowid: returningId ? Number(result.rows[0]?.id ?? 0) : 0 };
}

function reply(message) {
  port.postMessage(message);
  Atomics.store(flag, 0, 1);
  Atomics.notify(flag, 0);
}

const ready = connect();

parentPort.on('message', async (request) => {
  try {
    await ready;
    const result = request.kind === 'exec' ? await exec(request.sql) : await run(request.kind, request.sql, request.params || []);
    reply({ ok: true, result });
  } catch (error) {
    reply({ ok: false, error: { message: String((error && error.message) || error), code: error && error.code } });
  }
});

// startup failures (wrong password, server down) are reported on the first request
ready.catch(() => {});
