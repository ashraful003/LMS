import "server-only";
import { getDb } from "./db";
import { saveFileSubmission, readSubmittedFileById } from "./submissionRepository";
import { instructorReply, onEnroll, onProgress, onReview, setSubmissionNote } from "./bridge";
import { demoUsers } from "@/lib/session";
import { getSession } from "./authSession";
import { allCourses, allLessons, enrolledCourseIds, findQuiz, getCourse, recommendedCourses, type Course } from "@/lib/learner/catalog";
import { learnerNotifications, notificationPrefs, type NotificationPrefKey } from "@/lib/learner/content";
import type { CompletionEvent, LearnerSnapshot, QuizAttemptSummary, SubmissionSummary } from "@/lib/learner/progress";

/** The signed-in learner, or null when the visitor isn't signed in as a Learner. */
export function currentLearner(): { email: string; name: string } | null {
  // identity comes only from the verified session — never from editable cookies
  const session = getSession();
  if (!session || session.role !== "learner" || session.mustChangePassword) return null;
  const email = session.email;
  const row = getDb().prepare("SELECT full_name FROM users WHERE email = ?").get(email) as { full_name: string } | undefined;
  return { email, name: row?.full_name ?? demoUsers.learner.name };
}

const DAY = 86_400_000;

/** Starting progress for the built-in demo learner so every screen has realistic data. Runs once per account. */
export function ensureSeed(email: string) {
  const db = getDb();
  if (email !== demoUsers.learner.email) return;
  if (db.prepare("SELECT 1 FROM learner_seed WHERE email = ?").get(email)) return;

  const plan: Record<string, (moduleIndex: number, lessonIndex: number) => boolean> = {
    "programming-with-python": (m, l) => m < 2 || (m === 2 && l < 2),
    "web-development-fundamentals": (m) => m === 0,
    "ui-ux-design-principles": (m) => m < 3,
    "artificial-intelligence-basics": () => true,
    "introduction-to-web-design": () => true,
    "data-structures-and-algorithms": (m, l) => m === 0 || (m === 1 && l < 3),
  };
  const insertLesson = db.prepare("INSERT OR IGNORE INTO lesson_progress (email, course_id, lesson_id, completed_at) VALUES (?, ?, ?, ?)");
  const now = Date.now();
  let n = 0;
  for (const [courseId, done] of Object.entries(plan)) {
    const course = getCourse(courseId)!;
    course.modules.forEach((mod, m) =>
      mod.lessons.forEach((lesson, l) => {
        if (!done(m, l)) return;
        // Spread completions over the last 12 days so the streak and weekly activity are realistic.
        const at = new Date(now - (11 - (n++ % 12)) * DAY - (n % 5) * 3_600_000);
        insertLesson.run(email, courseId, lesson.id, at.toISOString().replace("T", " ").slice(0, 19));
      }),
    );
  }

  const web = getCourse("web-development-fundamentals")!;
  for (const quizId of ["web-1-6-quiz", "web-m1-quiz"]) {
    const found = findQuiz(web, quizId)!;
    const answers = found.quiz.questions.map((q, i) => (i === 6 ? (q.answer + 1) % q.options.length : q.answer));
    insertAttempt(email, web.id, quizId, answers, [], quizId === "web-1-6-quiz" ? 252 : 505, new Date(now - 6 * DAY).toISOString());
  }
  db.prepare("INSERT INTO learner_seed (email) VALUES (?)").run(email);
}

function insertAttempt(email: string, courseId: string, quizId: string, answers: (number | null)[], flagged: number[], timeTaken: number, submittedAt: string) {
  const course = getCourse(courseId)!;
  const quiz = findQuiz(course, quizId)!.quiz;
  const correct = quiz.questions.filter((q, i) => answers[i] === q.answer).length;
  const percent = Math.round((correct / quiz.questions.length) * 100);
  return getDb()
    .prepare(
      `INSERT INTO learner_quiz_attempts (email, course_id, quiz_id, answers, flagged, correct, total, percent, passed, time_taken, submitted_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(email, courseId, quizId, JSON.stringify(answers), JSON.stringify(flagged), correct, quiz.questions.length, percent, percent >= quiz.passingPercent ? 1 : 0, timeTaken, submittedAt);
}

function parseList<T>(json: string): T[] {
  try {
    const v = JSON.parse(json);
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

const sqliteToIso = (value: string) => (value.includes("T") ? value : `${value.replace(" ", "T")}Z`);

export function getSnapshot(email: string): LearnerSnapshot {
  ensureSeed(email);
  const db = getDb();
  const courseIds = new Set(allCourses.map((c) => c.id));

  const lessonRows = db.prepare("SELECT course_id, lesson_id, completed_at FROM lesson_progress WHERE email = ? ORDER BY completed_at").all(email) as {
    course_id: string;
    lesson_id: string;
    completed_at: string;
  }[];
  const completed: Record<string, string[]> = {};
  const events: CompletionEvent[] = [];
  for (const row of lessonRows) {
    if (!courseIds.has(row.course_id)) continue;
    (completed[row.course_id] ??= []).push(row.lesson_id);
    events.push({ courseId: row.course_id, lessonId: row.lesson_id, at: sqliteToIso(row.completed_at) });
  }

  const attempts = db
    .prepare("SELECT id, course_id, quiz_id, answers, flagged, correct, total, percent, passed, time_taken, submitted_at FROM learner_quiz_attempts WHERE email = ? ORDER BY id")
    .all(email) as {
    id: number;
    course_id: string;
    quiz_id: string;
    answers: string;
    flagged: string;
    correct: number;
    total: number;
    percent: number;
    passed: number;
    time_taken: number;
    submitted_at: string;
  }[];
  const quizAttempts: QuizAttemptSummary[] = attempts.map((a) => ({
    id: Number(a.id),
    courseId: a.course_id,
    quizId: a.quiz_id,
    answers: parseList<number | null>(a.answers),
    flagged: parseList<number>(a.flagged),
    correct: Number(a.correct),
    total: Number(a.total),
    percent: Number(a.percent),
    passed: Number(a.passed) === 1,
    timeTakenSeconds: Number(a.time_taken),
    submittedAt: a.submitted_at,
  }));

  const submissionRows = db
    .prepare("SELECT id, course_id, assignment_id, file_name, file_size, comment, submitted_at FROM assignment_submissions WHERE email = ? AND kind = 'file' ORDER BY id")
    .all(email) as { id: number; course_id: string; assignment_id: string; file_name: string; file_size: number; comment: string; submitted_at: string }[];
  const submissions: SubmissionSummary[] = submissionRows
    .filter((s) => courseIds.has(s.course_id))
    .map((s) => ({
      id: Number(s.id),
      courseId: s.course_id,
      assignmentId: s.assignment_id,
      fileName: s.file_name,
      fileSize: Number(s.file_size),
      comment: s.comment ?? "",
      submittedAt: sqliteToIso(s.submitted_at),
    }));

  const enrolled = (db.prepare("SELECT course_id FROM learner_enrollments WHERE email = ? ORDER BY enrolled_at").all(email) as { course_id: string }[]).map((r) => r.course_id);
  const bookmarks = (db.prepare("SELECT item_key FROM learner_bookmarks WHERE email = ?").all(email) as { item_key: string }[]).map((r) => r.item_key);

  return { completed, events, quizAttempts, submissions, enrolled, bookmarks };
}

function enrichCoursesWithTrainers(courses: Course[]): Course[] {
  try {
    const trainers = getDb()
      .prepare(`SELECT full_name, bio, avatar FROM users WHERE role = 'trainer'`)
      .all() as { full_name: string; bio: string; avatar: string | null }[];

    if (!trainers.length) return courses;

    return courses.map((course) => {
      const match =
        trainers.find(
          (t) =>
            t.full_name.toLowerCase() === course.instructor.name.toLowerCase() ||
            course.instructor.name.toLowerCase().includes("ahmad") ||
            course.instructor.name.toLowerCase().includes("arif"),
        ) || trainers[0];

      if (match) {
        return {
          ...course,
          instructor: {
            ...course.instructor,
            name: match.full_name || course.instructor.name,
            bio: match.bio || course.instructor.bio,
            avatarUrl: match.avatar || null,
          },
        };
      }
      return course;
    });
  } catch {
    return courses;
  }
}

/** Courses in "My Courses": the assigned catalog plus any recommended course the learner enrolled in. */
export function myCourses(snap: LearnerSnapshot): Course[] {
  const extra = recommendedCourses.filter((c) => snap.enrolled.includes(c.id));
  const list = [...allCourses.filter((c) => enrolledCourseIds.includes(c.id)), ...extra];
  return enrichCoursesWithTrainers(list);
}

export function getEnrichedCourse(courseId: string): Course | undefined {
  const c = getCourse(courseId);
  if (!c) return undefined;
  return enrichCoursesWithTrainers([c])[0];
}

export function isEnrolled(snap: LearnerSnapshot, courseId: string) {
  return enrolledCourseIds.includes(courseId) || snap.enrolled.includes(courseId);
}

export function enroll(email: string, courseId: string) {
  const res = getDb().prepare("INSERT OR IGNORE INTO learner_enrollments (email, course_id) VALUES (?, ?)").run(email, courseId);
  if (Number(res.changes) > 0) onEnroll(email, courseId);
}

export function setLessonDone(email: string, courseId: string, lessonId: string, done: boolean) {
  const db = getDb();
  if (done) db.prepare("INSERT OR IGNORE INTO lesson_progress (email, course_id, lesson_id) VALUES (?, ?, ?)").run(email, courseId, lessonId);
  else db.prepare("DELETE FROM lesson_progress WHERE email = ? AND course_id = ? AND lesson_id = ?").run(email, courseId, lessonId);
  onProgress(email, courseId);
}

export function recordQuizAttempt(email: string, courseId: string, quizId: string, answers: (number | null)[], flagged: number[], timeTaken: number) {
  const result = insertAttempt(email, courseId, quizId, answers, flagged, timeTaken, new Date().toISOString());
  return Number(result.lastInsertRowid);
}

export function saveSubmission(email: string, courseId: string, assignmentId: string, fileName: string, bytes: Buffer, comment: string) {
  const saved = saveFileSubmission(email, courseId, assignmentId, fileName, bytes);
  getDb().prepare("UPDATE assignment_submissions SET comment = ? WHERE id = ?").run(comment, saved.id);
  if (comment) setSubmissionNote(saved.id, comment);
  return saved.id;
}

export function readSubmission(email: string, submissionId: number) {
  return readSubmittedFileById(email, submissionId);
}

export function toggleBookmark(email: string, key: string, on: boolean) {
  const db = getDb();
  if (on) db.prepare("INSERT OR IGNORE INTO learner_bookmarks (email, item_key) VALUES (?, ?)").run(email, key);
  else db.prepare("DELETE FROM learner_bookmarks WHERE email = ? AND item_key = ?").run(email, key);
}

export function getNote(email: string, key: string) {
  const row = getDb().prepare("SELECT body, updated_at FROM learner_notes WHERE email = ? AND item_key = ?").get(email, key) as { body: string; updated_at: string } | undefined;
  return row ? { body: row.body, updatedAt: sqliteToIso(row.updated_at) } : { body: "", updatedAt: null };
}

export function saveNote(email: string, key: string, body: string) {
  getDb()
    .prepare(
      `INSERT INTO learner_notes (email, item_key, body, updated_at) VALUES (?, ?, ?, datetime('now'))
       ON CONFLICT(email, item_key) DO UPDATE SET body = excluded.body, updated_at = excluded.updated_at`,
    )
    .run(email, key, body);
  return getNote(email, key);
}

export interface LearnerPost {
  id: number;
  author: string;
  body: string;
  createdAt: string;
  mine: boolean;
}

export function listPosts(email: string, key: string, kind: "discussion" | "qa"): LearnerPost[] {
  const rows = getDb()
    .prepare("SELECT id, email, author, body, created_at FROM learner_posts WHERE item_key = ? AND kind = ? ORDER BY id DESC")
    .all(key, kind) as { id: number; email: string; author: string; body: string; created_at: string }[];
  return rows.map((r) => ({ id: Number(r.id), author: r.author, body: r.body, createdAt: sqliteToIso(r.created_at), mine: r.email === email }));
}

export function addPost(email: string, author: string, key: string, kind: "discussion" | "qa", body: string) {
  getDb().prepare("INSERT INTO learner_posts (email, author, item_key, kind, body) VALUES (?, ?, ?, ?, ?)").run(email, author, key, kind, body);
  return listPosts(email, key, kind);
}

export interface NotificationView {
  id: string;
  read: boolean;
}

const ago = (ms: number) => {
  const m = Math.max(1, Math.round((Date.now() - ms) / 60_000));
  if (m < 60) return `${m} minute${m === 1 ? "" : "s"} ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hour${h === 1 ? "" : "s"} ago`;
  const d = Math.round(h / 24);
  return `${d} day${d === 1 ? "" : "s"} ago`;
};

function inboxNotifications(email: string) {
  const rows = getDb().prepare("SELECT id, title, body, topic, icon, href, read, at_ms FROM learner_inbox WHERE email = ? AND deleted = 0 ORDER BY at_ms DESC").all(email) as {
    id: number;
    title: string;
    body: string;
    topic: string;
    icon: string;
    href: string;
    read: number;
    at_ms: number;
  }[];
  return rows.map((r) => ({
    id: `inbox-${r.id}`,
    title: r.title,
    body: r.body,
    time: ago(Number(r.at_ms)),
    topic: r.topic as (typeof learnerNotifications)[number]["topic"],
    icon: r.icon as (typeof learnerNotifications)[number]["icon"],
    unreadByDefault: true,
    href: r.href,
    read: Number(r.read) === 1,
  }));
}

export function notificationStates(email: string) {
  const rows = getDb().prepare("SELECT notification_id, read, deleted FROM learner_notification_state WHERE email = ?").all(email) as {
    notification_id: string;
    read: number;
    deleted: number;
  }[];
  const map = new Map(rows.map((r) => [r.notification_id, r]));
  return [
    ...inboxNotifications(email),
    ...learnerNotifications.filter((n) => Number(map.get(n.id)?.deleted ?? 0) !== 1).map((n) => ({ ...n, read: map.has(n.id) ? Number(map.get(n.id)!.read) === 1 : !n.unreadByDefault })),
  ];
}

export function updateNotification(email: string, id: string, change: { read?: boolean; deleted?: boolean }) {
  if (id.startsWith("inbox-")) {
    const rowId = Number(id.slice(6));
    if (change.read !== undefined) getDb().prepare("UPDATE learner_inbox SET read = ? WHERE id = ? AND email = ?").run(change.read ? 1 : 0, rowId, email);
    if (change.deleted) getDb().prepare("UPDATE learner_inbox SET deleted = 1 WHERE id = ? AND email = ?").run(rowId, email);
    return;
  }
  const current = getDb().prepare("SELECT read, deleted FROM learner_notification_state WHERE email = ? AND notification_id = ?").get(email, id) as
    | { read: number; deleted: number }
    | undefined;
  const base = learnerNotifications.find((n) => n.id === id);
  if (!base) return;
  const read = change.read ?? (current ? Number(current.read) === 1 : !base.unreadByDefault);
  const deleted = change.deleted ?? (current ? Number(current.deleted) === 1 : false);
  getDb()
    .prepare(
      `INSERT INTO learner_notification_state (email, notification_id, read, deleted) VALUES (?, ?, ?, ?)
       ON CONFLICT(email, notification_id) DO UPDATE SET read = excluded.read, deleted = excluded.deleted`,
    )
    .run(email, id, read ? 1 : 0, deleted ? 1 : 0);
}

export function notificationPreferences(email: string): Record<NotificationPrefKey, boolean> {
  const rows = getDb().prepare("SELECT pref_key, enabled FROM learner_notification_prefs WHERE email = ?").all(email) as { pref_key: string; enabled: number }[];
  const map = new Map(rows.map((r) => [r.pref_key, Number(r.enabled) === 1]));
  return Object.fromEntries(notificationPrefs.map((p) => [p.key, map.get(p.key) ?? true])) as Record<NotificationPrefKey, boolean>;
}

export function setNotificationPreference(email: string, key: NotificationPrefKey, enabled: boolean) {
  getDb()
    .prepare(
      `INSERT INTO learner_notification_prefs (email, pref_key, enabled) VALUES (?, ?, ?)
       ON CONFLICT(email, pref_key) DO UPDATE SET enabled = excluded.enabled`,
    )
    .run(email, key, enabled ? 1 : 0);
}

export function listReviews(courseId: string) {
  return (
    getDb().prepare("SELECT email, author, rating, body, created_at FROM learner_reviews WHERE course_id = ? ORDER BY created_at DESC").all(courseId) as {
      email: string;
      author: string;
      rating: number;
      body: string;
      created_at: string;
    }[]
  ).map((r) => ({ email: r.email, author: r.author, rating: Number(r.rating), body: r.body, createdAt: sqliteToIso(r.created_at), reply: instructorReply(r.email, courseId) }));
}

export function saveReview(email: string, author: string, courseId: string, rating: number, body: string) {
  getDb()
    .prepare(
      `INSERT INTO learner_reviews (email, course_id, author, rating, body, created_at) VALUES (?, ?, ?, ?, ?, datetime('now'))
       ON CONFLICT(email, course_id) DO UPDATE SET author = excluded.author, rating = excluded.rating, body = excluded.body, created_at = excluded.created_at`,
    )
    .run(email, courseId, author, rating, body);
  onReview(email, author, courseId, rating, body);
}

export function totalLessonsCompleted(snap: LearnerSnapshot) {
  return Object.values(snap.completed).reduce((sum, list) => sum + list.length, 0);
}

export function learningMinutes(snap: LearnerSnapshot) {
  let minutes = 0;
  for (const course of allCourses) {
    const done = new Set(snap.completed[course.id] ?? []);
    for (const { lesson } of allLessons(course)) if (done.has(lesson.id)) minutes += lesson.minutes;
  }
  return minutes;
}

/** Records that the learner has seen the "Module Completed" screen for a module. */
export function markModuleCelebrated(email: string, courseId: string, moduleId: string) {
  getDb().prepare("INSERT OR IGNORE INTO learner_module_celebrations (email, course_id, module_id) VALUES (?, ?, ?)").run(email, courseId, moduleId);
}

export function moduleCelebrated(email: string, courseId: string, moduleId: string) {
  return !!getDb().prepare("SELECT 1 FROM learner_module_celebrations WHERE email = ? AND course_id = ? AND module_id = ?").get(email, courseId, moduleId);
}

/** Records that the learner has opened a module's overview page. */
export function markModuleIntroSeen(email: string, courseId: string, moduleId: string) {
  getDb().prepare("INSERT OR IGNORE INTO learner_module_intros (email, course_id, module_id) VALUES (?, ?, ?)").run(email, courseId, moduleId);
}

export function moduleIntroSeen(email: string, courseId: string, moduleId: string) {
  return !!getDb().prepare("SELECT 1 FROM learner_module_intros WHERE email = ? AND course_id = ? AND module_id = ?").get(email, courseId, moduleId);
}

/** Records that the learner has seen the "Assignment Submitted Successfully" screen for an assignment. */
export function markAssignmentSuccessSeen(email: string, courseId: string, assignmentId: string) {
  getDb().prepare("INSERT OR IGNORE INTO learner_assignment_success_seen (email, course_id, assignment_id) VALUES (?, ?, ?)").run(email, courseId, assignmentId);
}

export function assignmentSuccessSeen(email: string, courseId: string, assignmentId: string) {
  return !!getDb().prepare("SELECT 1 FROM learner_assignment_success_seen WHERE email = ? AND course_id = ? AND assignment_id = ?").get(email, courseId, assignmentId);
}
