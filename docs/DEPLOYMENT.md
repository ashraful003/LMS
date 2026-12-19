# Putting the system online: Vercel and Supabase

Three pieces, on two services:

| Piece | Where | Root Directory |
|---|---|---|
| Website | a Vercel project | `web` |
| API (NestJS) | a second Vercel project, as one serverless function | `backend` |
| Database and course files | one Supabase project | |

Supabase gives PostgreSQL and file storage; it cannot run the NestJS API (a Supabase "Edge Function" is a different
runtime), which is why the API is the second Vercel project. Nothing else is involved: no Render, no proxy between the
two Vercel projects. The website talks to the API by its Vercel address (`BACKEND_API_URL`) and to Supabase directly
(`WEB_DATABASE_URL`).

**What was checked, and what was not.** Checked on the development computer: the API loads through the same entry
file Vercel uses (`backend/api/index.js`) and answers health, courses, sign-in and CORS; the traced function is 45 MB
(Vercel allows 250 MB) and holds the compiled app, Prisma, Nest and the S3 client; `backend/scripts/supabase-setup.mjs`
ran against a local PostgreSQL that imitates a Supabase admin user (not a superuser, with Supabase's open grants for
`anon` and `authenticated`) and the lock-down removed those grants; the website's database worker connects with
`sslmode=require&uselibpqcompat=true` to a server with a self-signed certificate and fails with plain `sslmode=require`.
**Not checked:** a real Supabase project (pooler behaviour, whether it lets the admin create a `BYPASSRLS` role,
Storage through its S3 endpoint), a real Vercel deployment of either project.

## What the API cannot do on Vercel

The API was written as a server that keeps running. As a function it answers requests and nothing more:

- **Video, audio and slide processing, and narration (text to speech)** need FFmpeg, Poppler, LibreOffice and Python,
  which a function does not have. Uploading such media works up to the size limit below, but it is not processed.
- **Background work after a response** (the media and certificate queues) and the **daily jobs** do not run reliably;
  set `DAILY_JOBS=off`. Certificates that are issued inside a request still work.
- **Uploads through the API are limited to about 4.5 MB** (Vercel's request limit). Files that go straight from the
  browser to the bucket with a signed URL are not limited by it.
- **First request after a quiet time** takes a second or two longer.

If these matter, the API has to run on a host that keeps a Node server running (`backend/Dockerfile` is for that) and
only the database and files stay on Supabase; the steps for the database and the website below do not change.

The website itself has one more limit: files it stores itself (assignment file submissions, message attachments,
studio uploads made through the website) need a disk, and Vercel's is read-only. Text submissions work. `WEB_UPLOAD_DIR`
moves the folder, but `/tmp` is erased between runs.

## Order of work

### 1. Supabase

1. Create a project. Pick the region closest to where the Vercel functions run (Vercel → Settings → Functions; each
   page makes many small queries and every one pays the distance). Keep the database password.
2. Project → **Connect**: copy the **Session pooler** connection string (host `aws-0-<region>.pooler.supabase.com`,
   port 5432, user `postgres.<project reference>`). The *Direct connection* host answers on IPv6 only and Vercel may
   not reach it.
3. On your own computer, in PowerShell (the connection string is the password-bearing secret: type it only there):

```powershell
cd backend
$env:SUPABASE_ADMIN_URL = 'postgresql://postgres.<ref>:<database password>@aws-0-<region>.pooler.supabase.com:5432/postgres'
node scripts/supabase-setup.mjs
```

It creates the four roles with new random passwords, the schema `web` for the website, and closes the public REST
rights Supabase hands out by default (without that, the user table would be readable through
`https://<ref>.supabase.co/rest/v1/`). It then prints the settings for both Vercel projects **once**: copy them at
once (`--reset-passwords` makes new ones). If the project refuses `BYPASSRLS` for `proshikhon_platform`, it says so;
platform-wide reports are then limited to one organization at a time.

4. Copy the data from this computer (`pg_dump` only reads the local database), then restore it with the same session
   pooler connection (`<ref>` and the password as above; the dump holds real data and password hashes, so delete it
   afterwards and do not commit it):

```powershell
& "C:\Program Files\PostgreSQL\18\bin\pg_dump.exe" -Fc -h 127.0.0.1 -p 5432 -U postgres -f proshikhon.dump proshikhon
$env:PGPASSWORD = '<database password>'
& "C:\Program Files\PostgreSQL\18\bin\pg_restore.exe" -h aws-0-<region>.pooler.supabase.com -p 5432 -U postgres.<ref> -d postgres --exit-on-error --single-transaction proshikhon.dump
```

5. Check it: `node scripts/supabase-setup.mjs --check` (same `SUPABASE_ADMIN_URL`). It closes the public REST rights
   again (the restore creates tables as the admin user) and lists any problem: missing tables, wrong owners, row-level
   security not forced, no user accounts.

### 2. The demo passwords (before anyone can reach the API)

The seed data has four accounts (learner, trainer, HR, platform admin) that share a password written in the public
source code. On a site anyone can open, that is an open door to the platform admin. Change them now:

```powershell
$env:PLATFORM_DATABASE_URL = 'postgresql://proshikhon_platform.<ref>:<platform password>@aws-0-<region>.pooler.supabase.com:5432/postgres'
node scripts/set-password.mjs --demo
```

It asks for each password twice (not shown; 12 or more characters with upper case, lower case and a digit), signs the
account out everywhere and keeps nothing but the hash. Accounts you do not want can be removed instead.

### 3. Course files (Supabase Storage)

Storage → create a **private** bucket (for example `proshikhon-media`). Storage → Settings → **S3 Connection**: note the
endpoint (`https://<ref>.supabase.co/storage/v1/s3`) and the region, and create an access key. The API already speaks
this protocol with path-style addresses (what Supabase requires). If the browser cannot upload straight to the bucket
because of cross-origin rules, use an S3 or R2 bucket instead; only the five `STORAGE_*` settings change.

### 4. The API project on Vercel

New Project → import the repository → **Root Directory: `backend`** (the settings in `backend/vercel.json` are read from
there: build `prisma generate` + `npm run build`, one function, every path rewritten to it). Settings → Environment
Variables, Production, **before the first deploy** (names as in `backend/.env.example`; secrets must be new values):

| Setting | Value |
|---|---|
| `NODE_ENV` | `production` |
| `DAILY_JOBS` | `off` |
| `APP_URL` | this project's own address, for example `https://proshikhon-api.vercel.app` |
| `WEB_APP_URL`, `CORS_ORIGINS` | the website's address (add it after step 5, then redeploy) |
| `DATABASE_URL`, `PLATFORM_DATABASE_URL`, `MIGRATION_DATABASE_URL` | the three lines `supabase-setup.mjs` printed |
| `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` | 32 characters or more, different from each other |
| `LEARNING_SERVICE_KEY` | 32 characters or more; **the same value** goes into the website |
| `CERTIFICATE_SECRET` | set once and keep it: changing it makes every issued certificate fail the public check |
| `MEDIA_STORAGE=s3`, `STORAGE_ENDPOINT`, `STORAGE_REGION`, `STORAGE_BUCKET`, `STORAGE_ACCESS_KEY`, `STORAGE_SECRET_KEY` | step 3 |
| `SMTP_*` | mail for invitations and password resets |

Generate secrets with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. Deploy, then open
`https://<api>/api/v1/health`: 200 means the function runs and reaches the database.

### 5. The website project on Vercel

New Project → import the repository again → **Root Directory: `web`**, region as above. Environment Variables,
Production, before the first deploy (names as in `web/.env.example`):

| Setting | Value |
|---|---|
| `BACKEND_API_URL` | `https://<api>/api/v1` (the API project's address) |
| `LEARNING_SERVICE_KEY` | the same value as in the API |
| `WEB_DATABASE_URL` | the `WEB_DATABASE_URL` line `supabase-setup.mjs` printed (session pooler, `proshikhon_web.<ref>`, ends `?sslmode=require&uselibpqcompat=true`) |
| `SESSION_SECRET` | 32 characters or more. **Required**: without it every visitor counts as signed out |
| `MEDIA_ORIGINS` | the bucket's address, when media is served from it directly |

`BACKEND_API_URL` and `MEDIA_ORIGINS` are part of the page security headers, which are fixed at build time: after
changing either, redeploy. Put the website's address into the API's `WEB_APP_URL` and `CORS_ORIGINS` and redeploy the API.

### 6. Make both projects public

Each project: Settings → **Deployment Protection** → turn **Vercel Authentication** off for Production. While it is on,
only people signed in to your Vercel account can open the address, and the website's own calls to the API get Vercel's
sign-in page instead of an answer.

### 7. Take the old links away

In the website project: Settings → Domains / the rewrites of any earlier `vercel.json` / Environment Variables: remove
anything that points to a `onrender.com` address, and delete the Render services in Render if you no longer use them.
The website needs no proxy: Vercel serves it and it finds its own address.

### 8. Check

Open the website and sign in with a demo account whose password you changed in step 2. Then point the phone app at the
API (`--dart-define=API_URL=https://<api>/api/v1`) and sign in with the same account.

## If the API stays on Render instead

`render.yaml` (a free database and key-value store) and `backend/scripts/render-start.cjs` are kept for this. The API
runs there as a normal Node server, so everything in "What the API cannot do on Vercel" except the missing media tools
does not apply. In the API service: Build Command `npm ci && npx prisma generate && npm run build`, Start Command
`node scripts/render-start.cjs` (Root Directory `backend`). It creates the restricted roles, applies the migrations,
checks that row-level security is forced, and starts `dist/src/main`. Settings it reads: `MIGRATION_DATABASE_URL`
(the database's own user), `RENDER_APP_DB_PASSWORD` and `RENDER_PLATFORM_DB_PASSWORD` (64 hexadecimal characters
each; the roles get these passwords), optionally `RENDER_WEB_DB_PASSWORD` for the website's role, plus the API
settings of step 4 (not the three database URLs: the script builds them). Set `TRUST_PROXY=1` there too, so that the
rate limit sees each visitor. It also runs on a throwaway local database: 7 migrations applied, the API answered
`/api/v1/health` 200. A Render service does not redeploy by itself unless Auto-Deploy is on: Manual Deploy →
Deploy latest commit.

### One account for each role, on the hosted database

A new hosted database has no accounts at all. `backend/scripts/create-role-users.mjs` makes one for each role (platform
admin, organization admin, trainer, learner) with passwords you type, and puts the admin, trainer and learner in one
organization. Run it on your own computer, in a terminal, with the address of the platform role, the same one the API
uses as `PLATFORM_DATABASE_URL`. On Render that is the host of the database's **External Database URL** with the user
`proshikhon_platform` and the password you gave as `RENDER_PLATFORM_DB_PASSWORD`, plus `?sslmode=require`. (The
database's own user is not suitable: row-level security is forced, so it cannot write accounts either.)

```powershell
cd backend
$env:PLATFORM_DATABASE_URL = 'postgresql://proshikhon_platform:<password>@<external host>/<database>?sslmode=require'
node scripts/create-role-users.mjs
```

It shows the database host and asks `yes` before writing anywhere that is not this computer. Each password is asked
twice and not shown (12 or more characters, upper case, lower case and a digit; `Demo@1234` is refused). Other
addresses or a different organization name: `--platform-admin=… --org-admin=… --trainer=… --learner=… --organization="…"`.
An account that exists already is left as it is (use `set-password.mjs` for it), so the script can be run again. It was
tested on a throwaway database that the API runs on, the way Render starts it: all four accounts sign in through the
API and through the website, the website's own tables go into the same database (schema `web`), and a second run
changes nothing. The courses, quizzes and the rest of the demo data are not created by it: restore them with the
`pg_dump`/`pg_restore` of step 1, aimed at this database.

### The phone app

The phone app needs no server setting of its own: it signs in to the API and uses the same accounts and data as the
website. A release build (`flutter build apk --release` in `Mobile`) talks to `ApiClient.hostedBaseUrl`, the Render API
(`https://proshikhon-backend.onrender.com/api/v1`); another API is chosen at build time with
`--dart-define=API_URL=https://<api>/api/v1`. A debug build (`flutter run`) still uses the computer it is developed on.
Nothing has to be allowed in CORS for it. On a free Render plan the API sleeps when idle: the app knocks on `/health`
when it opens and asks again when the front door answers 502 or 503, so the first sign-in after a quiet spell is slow,
not failed. Details and the install steps are in `Mobile/README.md`.

## When something fails

| What you see | Cause |
|---|---|
| 404 NOT_FOUND on every address | Root Directory is not `web` (website) or `backend` (API) |
| The address asks you to sign in to Vercel | Vercel Authentication is on (step 6) |
| An error naming `WEB_DATABASE_URL` | the setting is missing for Production |
| Sign-in does nothing, or you are signed out at once | `SESSION_SECRET` missing or shorter than 32 characters; `BACKEND_API_URL` wrong; `LEARNING_SERVICE_KEY` differs from the API's |
| "Sign-in is unavailable right now" | the website cannot reach the API or the API answered with an error: open `https://<api>/api/v1/health` |
| `self-signed certificate` in the log, from the database | `WEB_DATABASE_URL` ends in plain `sslmode=require`: use `sslmode=require&uselibpqcompat=true` |
| `ENETUNREACH` / host cannot be reached | the direct host `db.<ref>.supabase.co` is IPv6 only: use the pooler host in session mode (port 5432) |
| `Tenant or user not found` | a pooler user name is missing `.<project reference>` |
| `prepared statement ... already exists` from the API | `DATABASE_URL` uses the transaction pooler (port 6543) but lacks `?pgbouncer=true` |
| The website gets empty lists and sign-in says the password is wrong | the database holds the schema but no data: restore the dump (step 1.4), then step 2 |
| "Cross-site requests are not allowed." on sign-in | the address in the browser is not one the website knows as its own: put it, with `https://`, into `TRUSTED_ORIGINS` and redeploy |
| `EROFS` or "read-only file system" on an upload through the website | see the limit under "What the API cannot do on Vercel" |
| The browser blocks a request to the API | the website's address is missing from `CORS_ORIGINS` |
| A function times out | a function stops after 30 s (`backend/vercel.json`); a slow query or a cold database is the usual reason |
