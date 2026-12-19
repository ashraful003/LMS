# Putting the system online

The site on Vercel shows **404 NOT_FOUND** when Vercel builds from the top of the repository: the website is in `web/`,
and the top has no Next.js app. Set **Root Directory = `web`** (Project → Settings → General) and redeploy. That alone
gives a site with nowhere to store data, so this page lists everything else.

**What was checked, and what was not.** The website builds the way Vercel builds it (no database or API settings
present), and its database worker and the `pg` library are listed in every route's file trace. The hosted-database
steps below were run on a throwaway PostgreSQL 18 server with a non-superuser admin, as a managed host gives one:
99 tables and every row came across, forced row-level security still applies, the four roles sign in, and Prisma
reports the schema up to date. **Not checked:** a real Vercel deployment, a real managed PostgreSQL host, and the API
container (there is no Docker on the development computer, so `backend/Dockerfile` has never been built here).

## The parts

| Part | Where | Notes |
|---|---|---|
| Website (`web/`) | Vercel, Root Directory `web` | Next.js 14 |
| API (`backend/`) | a host that runs a container or Node 20 and gives a public HTTPS address (Render, Railway, Fly.io, a VPS) | NestJS keeps running; it does not belong in Vercel functions |
| Database | PostgreSQL **18 or newer**, one database `proshikhon` | The dump is made by PostgreSQL 18 tools, and an older server may refuse it. The host must let you create a role with `BYPASSRLS` (check this before choosing) |
| Course media | an S3-compatible bucket (S3, Cloudflare R2, MinIO) | API setting `MEDIA_STORAGE=s3`. A container's disk is wiped on every deploy |
| Phone app | `--dart-define=API_URL=https://<api-host>/api/v1` | the same API as the website |

## Order of work

### 1. The database

Passwords: make a new one for each role (`node -e "console.log(require('crypto').randomBytes(18).toString('hex'))"`),
not the local ones. Run as the host's admin user (a managed host's admin is not a superuser; this works for that):

```sql
CREATE ROLE proshikhon_owner    LOGIN CREATEDB NOSUPERUSER NOBYPASSRLS PASSWORD '<owner password>';
CREATE ROLE proshikhon_app      LOGIN NOSUPERUSER NOBYPASSRLS          PASSWORD '<app password>';
CREATE ROLE proshikhon_platform LOGIN NOSUPERUSER BYPASSRLS            PASSWORD '<platform password>';
CREATE ROLE proshikhon_web      LOGIN NOSUPERUSER NOBYPASSRLS          PASSWORD '<web password>';
GRANT proshikhon_owner, proshikhon_web TO <admin user>;   -- lets the restore hand the tables to these roles
CREATE DATABASE proshikhon OWNER proshikhon_owner TEMPLATE template0 ENCODING 'UTF8';
GRANT CONNECT, CREATE ON DATABASE proshikhon TO proshikhon_web;
ALTER ROLE proshikhon_web SET search_path = web;
```

Then copy the data from this computer (`pg_dump` only reads the local database):

```powershell
& "C:\Program Files\PostgreSQL\18\bin\pg_dump.exe" -Fc -h 127.0.0.1 -p 5432 -U postgres -f proshikhon.dump proshikhon
& "C:\Program Files\PostgreSQL\18\bin\pg_restore.exe" -h <host> -p <port> -U <admin user> -d proshikhon --exit-on-error --single-transaction proshikhon.dump
```

Add `sslmode=require` to the host's connection when it asks for SSL. The dump holds real data and password hashes:
delete it afterwards and do not commit it.

### 2. The demo passwords (before the API can be reached)

The seed data has four accounts (learner, trainer, HR, platform admin) that share a password written in the public
source code. On a site anyone can open, that is an open door to the platform admin. Change them first:

```powershell
cd backend
$env:PLATFORM_DATABASE_URL = 'postgresql://proshikhon_platform:<platform password>@<host>:<port>/proshikhon?schema=public&sslmode=require'
node scripts/set-password.mjs --demo
```

It asks for each password twice (not shown; 12 or more characters with upper case, lower case and a digit), signs the
account out everywhere and keeps nothing but the hash. Accounts you do not want can be removed instead.

### 3. The API

Build `backend/Dockerfile` (or run `npm run build` and `node dist/src/main.js` with Node 20). Settings (names as in
`backend/.env.example`; secrets must be new values, never the local ones):

| Setting | Value |
|---|---|
| `NODE_ENV` | `production` |
| `APP_URL` | the API's public address, for example `https://api.example.com` |
| `WEB_APP_URL`, `CORS_ORIGINS` | the website's address. Studio uploads go from the browser straight to the API, so the website must be in `CORS_ORIGINS` |
| `DATABASE_URL` | role `proshikhon_app` |
| `PLATFORM_DATABASE_URL` | role `proshikhon_platform` (reports across organizations) |
| `MIGRATION_DATABASE_URL` | role `proshikhon_owner`; only for running `npm run db:migrate` from your computer later (the image has no Prisma CLI) |
| `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` | 32 characters or more, different from each other |
| `LEARNING_SERVICE_KEY` | 32 characters or more; **the same value** goes into the website |
| `CERTIFICATE_SECRET` | set once and keep it: changing it makes every issued certificate fail the public check |
| `MEDIA_STORAGE=s3`, `STORAGE_ENDPOINT`, `STORAGE_REGION`, `STORAGE_BUCKET`, `STORAGE_ACCESS_KEY`, `STORAGE_SECRET_KEY` | the bucket; its CORS rule must allow `PUT` from the website's address |
| `SMTP_*` | mail for invitations and password resets |

Redis is not used today. The image does **not** contain FFmpeg, Poppler, LibreOffice, Python with PyMuPDF or fonts for
Bengali certificate names, so processing uploaded videos and slides and certificates with Bengali names need those
added to the image (paths: `FFMPEG_PATH`, `PDFTOPPM_PATH`, `SOFFICE_PATH`, `PYTHON_PATH`, `CERTIFICATE_FONT`).
Narration needs a cloud voice (`TTS_PROVIDER` with its key): the Windows voices used locally do not exist on Linux.

Check: `https://<api>/api/v1/health` answers 200.

### 4. The website on Vercel

1. Import the repository. Framework: Next.js. **Root Directory: `web`.** Region of the functions: the same region as the
   database (Settings → Functions): each page makes many small queries, and every one pays the distance.
2. Settings → Environment Variables, for Production, **before the first deploy** (names as in `web/.env.example`):

| Setting | Value |
|---|---|
| `BACKEND_API_URL` | `https://<api>/api/v1` |
| `LEARNING_SERVICE_KEY` | the same value as in the API |
| `WEB_DATABASE_URL` | role `proshikhon_web`. A direct connection, or a pooler in **session** mode (never transaction mode: the website keeps one connection and one `search_path`). For a host that signs its certificate itself (Supabase) end it with `?sslmode=require&uselibpqcompat=true`; plain `sslmode=require` makes the website check the certificate, and Node does not know that authority |
| `SESSION_SECRET` | 32 characters or more. **Required**: without it every visitor counts as signed out |
| `MEDIA_ORIGINS` | the bucket's address, when media is served from it directly |

3. Deploy. `BACKEND_API_URL` and `MEDIA_ORIGINS` are part of the page security headers, which are fixed at build time:
   after changing either, redeploy.
4. Put the Vercel address into the API's `WEB_APP_URL` and `CORS_ORIGINS` and restart the API.

### 5. Check

Open the website, sign in with a changed demo account, and look at a learner's courses. Then point the phone app at
the API and sign in with the same account.

## What does not work on Vercel

- **Files the website stores itself**: assignment file submissions, message attachments and studio uploads made
  through the website. Vercel's files are read-only, so these fail with an error (text submissions work). The folder
  can be moved with `WEB_UPLOAD_DIR`, but on Vercel the only writable place, `/tmp`, is erased between runs, so do not
  point it there for real use. Course video, slides and narration are not affected: they go to the API and the bucket.
  To keep these files, run the website on a server with a disk (`npm run build` then `npm start` in `web/`, with
  `WEB_UPLOAD_DIR` on a mounted volume) or add object storage to the website's code, which has not been done.
- **Many visitors at once**: every running function instance opens its own database connection. Keep the
  database's `max_connections` above the number of instances you expect.
- **First request after a quiet time** is slower (a new instance starts its worker thread).

## When something fails

| What you see | Cause |
|---|---|
| 404 NOT_FOUND on every address | Root Directory is not `web` |
| An error naming `WEB_DATABASE_URL` | the setting is missing for Production |
| Sign-in does nothing, or you are signed out at once | `SESSION_SECRET` missing or shorter than 32 characters; `BACKEND_API_URL` wrong; `LEARNING_SERVICE_KEY` differs from the API's |
| `self-signed certificate` in the log, from the database | `WEB_DATABASE_URL` ends in plain `sslmode=require`: use `sslmode=require&uselibpqcompat=true` |
| `ENETUNREACH` / host cannot be reached (Supabase) | the direct host `db.<project>.supabase.co` is IPv6 only. Use the pooler host in session mode (port 5432); its user name is `proshikhon_web.<project reference>` |
| `Tenant or user not found` (Supabase) | the pooler user name is missing `.<project reference>` |
| The website gets empty lists (no courses) and sign-in says the password is wrong | the database holds the schema but no data: restore the dump (see "The database") or run the seed, then run `set-password.mjs --demo` |
| "Cross-site requests are not allowed." on sign-in or sign-up | the address in the browser is not one the website knows as its own (it sits behind another host that does not pass `X-Forwarded-Host`). Put that address, with `https://`, into `TRUSTED_ORIGINS` and redeploy |
| `EROFS` or "read-only file system" on an upload | see "What does not work on Vercel" |
| The browser blocks a request to the API | the website's address is missing from `CORS_ORIGINS` |
