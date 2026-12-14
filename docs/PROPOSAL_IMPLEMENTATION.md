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

## Sprint 2: uploads and document narration (§5.1, §5.2)

| Requirement | Where |
|---|---|
| Signed multipart upload, magic-byte and size checks | `backend/src/modules/authoring/media-upload.service.ts`, `media-files.ts` |
| Video: HLS up to the source height, 64 kbps AAC, thumbnail sprite, waveform peaks | `modules/media/video-processing.ts` |
| Documents: LibreOffice, Poppler to WebP, PyMuPDF text and script pre-fill | `modules/media/document-processing.ts`, `scripts/extract_text.py` |
| Narration: microphone, upload, sync timings, AI voice (Azure, Google, ElevenLabs, Windows) | `voiceover.service.ts`, `modules/media/tts` |
| Publish gate (422 with slide ids and page numbers), also on the older publish endpoint | `publish-gate.ts` |
| Video slices and page-group segments, per-segment controls | `segment.rules.ts`, `course-authoring.service.ts` |
| Immutable versions: editing a published course makes a draft; enrolled learners stay | `course-authoring.service.ts` |
| Trainer screens | web `/studio/training` |
| Voiceover gate proof | `web/e2e/voiceover-gate.spec.ts` |

Storage and queue on a developer machine: files go to `backend/storage/media` (MinIO no longer
publishes a Windows build), and without Redis media jobs run inside the API process.

Not verified: DOC, DOCX and PPTX conversion (LibreOffice is not installed on this machine), the S3
driver, the cloud voices, and `backend/Dockerfile.media` (no Docker here).

## Sprints 3 to 6

Not built yet.
