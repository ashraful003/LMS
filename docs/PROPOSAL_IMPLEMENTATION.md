# Developer Technical Proposal: implementation status

Source: `Proshikhon_Developer_Technical_Proposal.docx`. This file maps its sections to code.

## Running it

| What | Command (from the folder) |
|---|---|
| PostgreSQL for the API (port 5433) | `backend`: `npm run db:local -- start` |
| Apply migrations | `backend`: `npm run db:migrate` |
| Import the web app's data (once) | `backend`: `node scripts/import-web-data.mjs` |
| API (port 4000) | `backend`: `npm run start:dev` |
| Web (port 3000) | `web`: `npm run dev` |

## Sprint 1: tenancy, roles, dashboard (§4.1, §9)

| Requirement | Where |
|---|---|
| PostgreSQL, forced row-level security, `tenant_id` on new tables | `backend/prisma/migrations`, `backend/src/database/tenant-db.ts` |
| Job roles apart from permission roles | `backend/src/modules/role-assignment` |
| Auto-enrolment on invite, CSV / HR-sync import, job-role change (async event) | `auto-enrollment.service.ts`, `job-roles.service.ts` |
| `role_auto` enrolments, due dates, mandatory flag, notification | same; `notifications/notifier.service.ts` |
| Learner dashboard, catalogue, self-enrolment | `backend/src/modules/learner`, web `/learn/training` |
| Admin screen for job roles, rules and imports | web `/job-roles` |
| Web app uses the API | `web/src/app/api/lms`, `web/src/lib/server/lms.ts`, `backend/src/modules/web-bridge` |

Not done: push and SMS notifications (no provider). E-mail is sent only when `SMTP_HOST` is set and
the queue server (Redis) is running.

## Sprints 2 to 6

Not built yet.
