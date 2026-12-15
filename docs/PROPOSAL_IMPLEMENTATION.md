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

On other ports, set `PORT`, `APP_URL` and `CORS_ORIGINS` for the API and `BACKEND_API_URL` for the web app.
Browser tests: `web`: `npx playwright test` (`E2E_BASE_URL` if the site is not on port 3000).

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

## Sprint 3: slicer and anti-skip player (§4.2, §4.3, §8)

| Requirement | Where |
|---|---|
| Server judges every report: interval merge, speed lock, high-water mark, tab focus, replay | `backend/src/modules/playback/integrity.rules.ts` |
| One player per learner (Redis lock, mirrored in PostgreSQL), violations audit log | `playback-lock.ts`, `playback.service.ts`, migration `0003_playback_sessions` |
| Sequential unlocking, module and enrolment roll-up, `enrollment.completed` event | `backend/src/modules/progression` |
| Web player: no native controls or PiP, blocked seek keys, pause on tab blur, idle check, 10 s reports kept in IndexedDB while offline | web `/learn/training/[courseId]`, `web/src/components/lms/player` |
| Narrated slides: "Next" locked until the page is heard and its transcript read to the end | `SlidePlayer.tsx`, `slide_segment.dart` |
| Mobile player: same rules, app lifecycle pause, no scrubber | `Mobile/lib/presentation/screens/training`, `services/playback_reporter.dart` |
| Anti-skip, tab-blur, one-player and slide-lock proofs | `web/e2e/player.spec.ts` |

Where this differs from the proposal, on purpose:

- The proposal allows each report to run 2.5 s over real time. Granted per report, that adds up to a skip,
  so the margin is lent once and has to be paid back by the following reports.
- Moving the high-water mark costs as much as watching the stretch, so it cannot creep forward in jumps.
- Unused time is banked for 120 s at most. So after a network drop at most that much is credited at once;
  both players pause before more than 100 s is waiting to be sent.

Mobile: the app keeps its own offline demo accounts. Company training is a separate screen (My Learning)
where the learner signs in with the website account. Run it with
`flutter run --dart-define=WEB_URL=http://<computer address>:3000` (the Android emulator default is already
`http://10.0.2.2:3000`). Video needs the API reachable on the same address.

Not verified: the mobile screens on a device or emulator (this machine has no emulator image). The app's
client and reporting logic were run against the live server (`Mobile/test/training_live_test.dart`).
Three older tests in `Mobile/test/organization_setup_test.dart` fail: they expect organisation ids the seed
data no longer has.

## Sprint 4: section quizzes and the grading queue (§5.3, §7.1, §8.4, §9)

| Requirement | Where |
|---|---|
| Seven question types, answer keys kept on the server (`options_json` is shown, `answer_key_json` and the rubric are not) | `backend/src/modules/quizzes/question.rules.ts` |
| Quiz on a segment (checkpoint) or a module (final exam, `segment_id NULL`); pass mark, attempts, cooldown, time limit, sampling, shuffling | `quiz-authoring.service.ts`, `quiz.dto.ts`; Training Studio `QuizEditor.tsx` |
| Server-timed attempts, +30 s grace, drafts saved every 15 s, late hand-in counts only saved answers | `quiz-attempt.service.ts`; web `QuizPlayer.tsx`; mobile `training_quiz_screen.dart` |
| Gate: segment watched (or rewatched), cooldown, attempts left, final exam needs every segment passed | `quiz.rules.ts` `attemptBlocker`, `quiz-attempt.service.ts` |
| `rewatch_segment_on_fail`: a failed try wipes the watched record and closes the quiz until the segment is watched again | `quiz-progress.ts`, `playback.service.ts` |
| Policy A (`block_until_graded`) and Policy B (`defer_to_certificate_gate`, default), segment states of the §4.3 diagram | `quiz.rules.ts` `judgeSubmission` and `segmentAfter` |
| Enrolment completes only when no written answer waits and every final is passed; the certificate claim now needs `COMPLETED` | `progression.ts`, `certificates.service.ts` |
| Trainer grading queue: oldest first, 48 h overdue badge, split view, rubric sliders, feedback, Pass and Request Revision, `quiz.graded` event | `grading.service.ts`; web `/studio/grading-queue` |
| Written answers: word minimum, image or PDF attachment checked by content (10 MB), rewrite after a revision request | `quiz-attempt.service.ts` |
| Endpoints `GET/POST learner/quizzes/:quizId[/attempts[/:id/submit]]`, `GET trainer/grading-queue`, `POST trainer/grading-queue/:responseId/grade` | `quiz.controllers.ts` |
| Policy A and B transitions, marking of all seven types, attempt limits | `quiz.rules.spec.ts` (Jest) |
| Whole flow against the API (35 checks, including another organisation being refused) | scratch script `e2e-sprint4.mjs` |
| "Written quiz certificate hold": the trainer builds the quiz in the Studio, the learner passes the marked part and carries on, completion is held, the trainer marks it in the queue and the course completes | `web/e2e/quiz.spec.ts` |

Where this differs from the proposal, on purpose:

- A written answer on a quiz that cannot pass any more (the marked part already fails, even with full marks on
  the essay) fails at once instead of waiting for a trainer to read it.
- Answers are never shown with a failed try while attempts remain; the explanation appears once the quiz is
  passed or the attempts are used up.
- The grading queue shows a trainer only the answers of their own courses (and unclaimed ones), never their own
  work, and a quiz in a published course cannot be edited in place (new version first).
- Progress shows 100 % while only a written answer is waiting. Completion, and so the certificate, waits for the
  trainer: the enrolment is `PENDING_GRADING`.

Fixed along the way: the compiler no longer reads the `.ts` video pieces under `backend/storage`, which would
have broken `npm run build` once anyone uploaded a video.

Mobile: all seven types, timer by the server clock, autosave, photo attachment, results and rewrite after a
revision request. PDF attachments and the trainer's grading queue are on the website only. The client was run
against the live server (`Mobile/test/training_live_test.dart`, with attachment upload); the screens were not
run on a device or emulator.

Not built yet: a way for a trainer to give a learner more attempts once they are used up (the proposal does not
describe one). The 48 h overdue alert is a badge in the queue and, from Sprint 5, a notice to the trainer.

## Sprint 5: certificates, recertification and offline sync (§5.4, §7.2, §8.5, §9)

| Requirement | Where |
|---|---|
| Certificate issued when the enrolment becomes `COMPLETED`, in the background, once per enrolment (`uq_certificate_enrollment`) | `certificates/certificate-issuer.service.ts` (`enrollment.completed` event, queue `certificate-issue`, job `cert-{enrollmentId}`) |
| Number `CERT-APEX-2026-004812`: organisation code, year, serial per organisation and year (advisory lock, so two certificates never share one) | `certificate.rules.ts` `certificateNumber`, `nextSerial`; the issuer |
| `verification_hash = SHA-256(number \|\| tenant \|\| user \|\| course \|\| issued_at \|\| final score \|\| secret)`, compared in constant time | `certificate.rules.ts` `verificationHash`, `hashMatches` |
| Open Badges 3.0 JSON-LD (`credentialSubject`, `achievement`, `issuanceDate`, `expirationDate`, `proof`) with a real `eddsa-jcs-2022` signature and a `did:key` issuer | `certificate.rules.ts` `openBadge`, `badgeIsIntact`; downloadable at `/verify/{number}/badge.json` |
| Branded PDF: logo, brand colours, learner name, department and job role, course, completion date, score, number, QR to the verify page | `certificate-pdf.ts`, `certificate-logo.ts`; stored under `t/{tenant}/certificates/` |
| Learner downloads the PDF; nobody else can | `GET learner/certificates/:number/pdf` (own certificates only, `Cache-Control: no-store`) |
| Public check without signing in: name, organisation, course, dates, "Hash valid" | `GET public/certificates/:number`; web `/verify/[certificateNumber]` |
| Daily job: reminders at 30, 14 and 7 days (each once); at expiry the certificate becomes `expired`, a new training round opens (cycle + 1, due in 30 days) and the learner sees `RECERT_REQUIRED` | `recertification.service.ts`, `scheduler/daily-jobs.service.ts`; web `MyTraining.tsx` |
| 48 h grading alert: one notice per trainer for answers waiting longer, never repeated for the same answer | `quizzes/grading-alerts.service.ts` (`sla_alerted_at`) |
| `POST learner/offline-telemetry/sync`: signed batches, monotonic timestamps, credit capped at 1x real time | `playback/offline-sync.service.ts`, `offline.rules.ts`, `offline.controller.ts` |
| Phone: stretches stored in an encrypted SQLite file (SQLCipher, key in Keychain/Keystore), stamped with the monotonic clock, signed with the key the server gave the phone, sent when signed in | `Mobile/lib/data/datasources/local/offline_watch_store.dart`, `presentation/services/offline_watch.dart` |
| Certificate numbers, hash, expiry and reminder rules, PDF, logos, offline rules | `certificate.rules.spec.ts` (19), `certificate-pdf.spec.ts` (8), `offline.rules.spec.ts` (18) |
| Phone recorder, signing against the text the server signs, retry and re-registration | `Mobile/test/offline_watch_test.dart` (20), and live against the API in `training_live_test.dart` |
| Whole flow against the API (58 checks: forged and edited batches, replay, too fast, 48 h alert, certificate, public check, tampering, reminders, expiry) | scratch script `e2e-sprint5.mjs` |
| "Written quiz certificate hold" ends with the certificate: PDF with a QR code, public page says valid, a made-up number finds nothing | `web/e2e/quiz.spec.ts` |

Where this differs from the proposal, on purpose:

- `POST learner/offline-telemetry/devices` is new. A batch is signed per phone, so the phone first has to be
  given a key; registering again gives a new one. The server keeps the key and checks every batch with it.
- `POST admin/daily-run` is new (organisation admins only; its `now` option is refused in production). It runs
  the daily job at once and lets the tests move the clock; without it the T-30/14/7 steps could not be tested.
- The daily job is a timer in the API (once a day after `DAILY_JOB_HOUR_UTC`), and every step claims its work in
  the database, so two API processes never send a reminder twice. It is not a BullMQ repeatable job.
- Certificates go through a BullMQ queue when Redis answers; Redis is not installed on this computer, so they
  run in-process instead (same code, same one-job-per-enrolment rule). Nothing here has been run against Redis.
- The QR code points to `WEB_APP_URL/verify/{number}` (the `/verify` part can be replaced with `VERIFY_BASE_URL`), not `verify.proshikhon.com`.
- `CERTIFICATE_SECRET` falls back to `JWT_REFRESH_SECRET`. Rotating either one makes older certificates fail the
  hash check, so set `CERTIFICATE_SECRET` once and keep it.
- The Open Badge is signed by a key derived from that secret, so the `did:key` is stable but the key is not held
  anywhere outside the server's configuration.
- A logo must be a PNG or JPEG on a public address (private and local addresses are refused, 2 MB, 3 s); a
  damaged PNG is left out rather than allowed to break the PDF. Non-Latin names need a font on the server (found
  on Windows; install Noto on Linux or set `CERTIFICATE_FONT`).
- The score and dates on a certificate are fixed when it is issued. A renewal is a new certificate, issued
  after the learner passes the new round.

Not built or not verified:

- Downloading media to the phone and playing it offline. The recorder, the encrypted store, signing and the
  sync are built and tested against the server, and the sync runs when the learner opens training, but no
  player screen records into them yet, so nothing is written there today. This needs a real device to build
  and check.
- The phone code was not built into an APK or run on a device or emulator (the encrypted store is tested only
  through its in-memory twin). SQLCipher adds native libraries to the APK; its size and the 144p / 2 GB RAM
  case are not measured.
- No Redis and no real queue worker were run. Memurai could not be installed here (the Windows permission
  prompt was cancelled).

## Sprint 6

Not built yet.
