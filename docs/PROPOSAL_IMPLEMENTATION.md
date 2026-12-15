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
describe one), and the 48 h overdue alert is only a badge until the daily job of Sprint 5.

## Sprints 5 and 6

Not built yet.
