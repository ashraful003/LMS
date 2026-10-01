import "server-only";
import { getDb } from "./db";
import { getItem, loadKind, logActivity, putItem } from "./studioRepository";
import { demoUsers } from "@/lib/session";
import { allLessons, findAssignment, getCourse } from "@/lib/learner/catalog";
import { assignment as legacyAssignment, courses as legacyCourses } from "@/lib/data/learnCourse";
import type { StudioAssignment, StudioConversation, StudioCourse, StudioLearner, StudioNotification, StudioReview, StudioSubmission } from "@/lib/studio/types";

/**
 * Connects what learners do with what their instructor sees (and back).
 * Every learner course is taught by the demo trainer account; each learner course maps to one studio course.
 */
export const LINKED_TRAINER = demoUsers.trainer.email;

const COURSE_LINK: Record<string, string> = {
  "web-development-fundamentals": "web-dev-bootcamp",
  "introduction-to-web-design": "web-dev-bootcamp",
  "intro-to-machine-learning": "data-analysis-with-python",
  "programming-with-python": "data-analysis-with-python",
  "database-management-systems": "data-analysis-with-python",
  "data-structures-and-algorithms": "data-analysis-with-python",
  "artificial-intelligence-basics": "ai-for-everyone",
  "introduction-to-artificial-intelligence": "ai-for-everyone",
  "software-engineering": "project-management-fundamentals",
  "project-management-essentials": "project-management-fundamentals",
  "ui-ux-design-principles": "graphic-design-for-non-designers",
  "sustainability-and-green-skills": "effective-communication-skills",
};

export function studioCourseFor(learnerCourseId: string) {
  return COURSE_LINK[learnerCourseId] ?? "web-dev-bootcamp";
}

const now = () => new Date().toISOString();
const key = (email: string) => email.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const learnerItemId = (email: string, studioCourseId: string) => `lk-${key(email)}-${studioCourseId}`;
const mirrorAssignmentId = (learnerCourseId: string, assignmentId: string) => `lk-${learnerCourseId}~${assignmentId}`;
const nameOf = (email: string) =>
  (getDb().prepare("SELECT full_name FROM users WHERE email = ?").get(email) as { full_name: string } | undefined)?.full_name ??
  email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

function safely(fn: () => void) {
  // A bridge failure must never break the learner's own action.
  try {
    fn();
  } catch (e) {
    console.error("[bridge]", e);
  }
}

function notifyTrainer(n: Omit<StudioNotification, "id" | "at" | "read">) {
  putItem(LINKED_TRAINER, "notifications", { id: `nt-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, at: now(), read: false, ...n });
}

/* ------------------------------------------------------------------ learner → trainer */

function learnerProgress(email: string, learnerCourseId: string) {
  const course = getCourse(learnerCourseId);
  const total = course ? allLessons(course).length : 0;
  if (!total) return 0;
  const done = getDb().prepare("SELECT COUNT(*) AS n FROM lesson_progress WHERE email = ? AND course_id = ?").get(email, learnerCourseId) as { n: number };
  return Math.min(100, Math.round((Number(done.n) / total) * 100));
}

function upsertLearner(email: string, learnerCourseId: string, isNewEnrollment: boolean) {
  const studioCourseId = studioCourseFor(learnerCourseId);
  const course = getItem(LINKED_TRAINER, "courses", studioCourseId) as StudioCourse | null;
  if (!course) return;
  const id = learnerItemId(email, studioCourseId);
  const existing = getItem(LINKED_TRAINER, "learners", id) as StudioLearner | null;
  const progress = learnerProgress(email, learnerCourseId);
  const learner: StudioLearner = {
    id,
    name: nameOf(email),
    email,
    courseId: studioCourseId,
    progress: Math.max(progress, existing?.progress ?? 0),
    lastActive: now(),
    status: progress >= 100 ? "Completed" : progress > 0 ? "Active" : "Not Started",
  };
  putItem(LINKED_TRAINER, "learners", learner);
  if (!existing && isNewEnrollment) {
    course.enrolled += 1;
    putItem(LINKED_TRAINER, "courses", course);
    logActivity(LINKED_TRAINER, learner.name, `Enrolled in ${course.title}`, `course:${course.id}`);
    notifyTrainer({ title: "New enrollment", body: `${learner.name} enrolled in ${course.title}.`, href: `/studio/courses/${course.id}?tab=learners`, kind: "enrollment" });
  }
}

export function onEnroll(email: string, learnerCourseId: string) {
  safely(() => upsertLearner(email, learnerCourseId, true));
}

export function onProgress(email: string, learnerCourseId: string) {
  safely(() => upsertLearner(email, learnerCourseId, false));
}

function assignmentInfo(learnerCourseId: string, assignmentId: string) {
  const course = getCourse(learnerCourseId);
  const found = course ? findAssignment(course, assignmentId) : null;
  if (found) return { title: found.assignment.title, description: found.assignment.subtitle, marks: found.assignment.points, courseTitle: course!.title };
  const legacy = legacyCourses.find((c) => c.id === learnerCourseId);
  if (legacy && assignmentId === legacyAssignment.id) return { title: legacyAssignment.title, description: legacyAssignment.summary, marks: legacyAssignment.details.totalPoints, courseTitle: legacy.title };
  return { title: assignmentId.replace(/[-_]+/g, " "), description: "", marks: 100, courseTitle: course?.title ?? learnerCourseId };
}

function ensureMirrorAssignment(learnerCourseId: string, assignmentId: string): StudioAssignment {
  const id = mirrorAssignmentId(learnerCourseId, assignmentId);
  const existing = getItem(LINKED_TRAINER, "assignments", id) as StudioAssignment | null;
  if (existing) return existing;
  const info = assignmentInfo(learnerCourseId, assignmentId);
  const a: StudioAssignment = {
    id,
    courseId: studioCourseFor(learnerCourseId),
    title: info.title,
    description: info.description || `Submitted from the learner course "${info.courseTitle}".`,
    dueDate: new Date(Date.now() + 7 * 86_400_000).toISOString(),
    dueTime: "11:59 PM",
    totalMarks: info.marks,
    type: "Individual",
    instructions: "",
    settings: { late: true, visible: true, plagiarism: false, multiple: true },
    rubric: [],
    resources: [],
    status: "Published",
    createdAt: now(),
    gradingCompleted: false,
  };
  putItem(LINKED_TRAINER, "assignments", a);
  return a;
}

/** A learner handed in an assignment: it lands in the instructor's grading queue. */
export function onSubmission(email: string, learnerCourseId: string, assignmentId: string, rowId: number, file: { name: string; size: number } | null, text: string | null) {
  safely(() => {
    const a = ensureMirrorAssignment(learnerCourseId, assignmentId);
    const attempts = loadKind(LINKED_TRAINER, "submissions").filter((s) => s.assignmentId === a.id && s.email === email).length + 1;
    const name = nameOf(email);
    const s: StudioSubmission & { learnerRowId: number } = {
      id: `lks-${rowId}`,
      assignmentId: a.id,
      learnerName: name,
      email,
      submittedAt: now(),
      fileName: file?.name ?? "Text submission.txt",
      sizeBytes: file?.size ?? Buffer.byteLength(text ?? ""),
      note: text ?? "",
      status: "Pending",
      wasLate: false,
      marks: null,
      feedback: "",
      rubricScores: {},
      draft: false,
      attempts,
      comments: [],
      history: [{ at: now(), text: `Submitted by ${name}` }],
      learnerRowId: rowId,
    };
    putItem(LINKED_TRAINER, "submissions", s);
    a.gradingCompleted = false;
    putItem(LINKED_TRAINER, "assignments", a);
    logActivity(LINKED_TRAINER, name, `Submitted ${a.title}`, "grading");
    notifyTrainer({ title: "New submission", body: `${name} submitted "${a.title}".`, href: `/studio/assignments/${encodeURIComponent(a.id)}/review?s=${s.id}`, kind: "submission" });
    upsertLearner(email, learnerCourseId, false);
  });
}

export function setSubmissionNote(rowId: number, note: string) {
  safely(() => {
    const s = getItem(LINKED_TRAINER, "submissions", `lks-${rowId}`) as StudioSubmission | null;
    if (!s) return;
    s.note = note;
    putItem(LINKED_TRAINER, "submissions", s);
  });
}

export interface LearnerGrade {
  status: "Pending" | "Graded" | "Revision";
  marks: number | null;
  total: number;
  feedback: string;
  gradedAt: string | null;
}

/** The instructor's verdict on the learner's latest submission, if any. */
export function gradeFor(email: string, learnerCourseId: string, assignmentId: string): LearnerGrade | null {
  try {
    const id = mirrorAssignmentId(learnerCourseId, assignmentId);
    const a = getItem(LINKED_TRAINER, "assignments", id) as StudioAssignment | null;
    if (!a) return null;
    const mine = loadKind(LINKED_TRAINER, "submissions")
      .filter((s) => s.assignmentId === id && s.email === email)
      .sort((x, y) => y.submittedAt.localeCompare(x.submittedAt))[0];
    if (!mine) return null;
    const graded = mine.status === "Graded";
    const last = [...mine.history].reverse().find((h) => /^Graded|Revision/.test(h.text));
    return { status: graded ? "Graded" : mine.status === "Revision" ? "Revision" : "Pending", marks: graded ? mine.marks : null, total: a.totalMarks, feedback: graded || mine.status === "Revision" ? mine.feedback : "", gradedAt: last?.at ?? null };
  } catch {
    return null;
  }
}

/** The learner's own uploaded file behind a bridged submission (for the instructor to download). */
export function learnerSubmissionRow(submissionId: string) {
  const s = getItem(LINKED_TRAINER, "submissions", submissionId) as (StudioSubmission & { learnerRowId?: number }) | null;
  return s?.learnerRowId ? { email: s.email, rowId: s.learnerRowId } : null;
}

/** A learner reviewed a course: it shows in the instructor's reviews. */
export function onReview(email: string, author: string, learnerCourseId: string, rating: number, body: string) {
  safely(() => {
    const studioCourseId = studioCourseFor(learnerCourseId);
    const course = getItem(LINKED_TRAINER, "courses", studioCourseId) as StudioCourse | null;
    if (!course) return;
    const id = `lkr-${key(email)}-${learnerCourseId}`;
    const existing = getItem(LINKED_TRAINER, "reviews", id) as StudioReview | null;
    const review: StudioReview & { link: { email: string; courseId: string } } = { id, courseId: studioCourseId, learnerName: author, rating, text: body, at: now(), reply: existing?.reply, link: { email, courseId: learnerCourseId } };
    putItem(LINKED_TRAINER, "reviews", review);
    if (!existing) {
      course.reviews += 1;
      putItem(LINKED_TRAINER, "courses", course);
      notifyTrainer({ title: "New review", body: `${author} rated ${course.title} ${rating}★.`, href: `/studio/courses/${course.id}?tab=reviews`, kind: "review" });
    }
  });
}

export function instructorReply(email: string, learnerCourseId: string): { body: string; at: string } | null {
  try {
    const r = getItem(LINKED_TRAINER, "reviews", `lkr-${key(email)}-${learnerCourseId}`) as StudioReview | null;
    return r?.reply ?? null;
  } catch {
    return null;
  }
}

const conversationId = (email: string, contactId: string) => `lkc-${key(email)}~${contactId}`;

/** A learner messaged an instructor: the thread appears in the instructor's inbox. */
export function onLearnerMessage(email: string, contact: { id: string; name: string; courseTitle?: string }, body: string, file?: { name: string; size: number }) {
  safely(() => {
    const id = conversationId(email, contact.id);
    const c = (getItem(LINKED_TRAINER, "conversations", id) as (StudioConversation & { link?: { email: string; contactId: string; as: string } }) | null) ?? {
      id,
      learnerName: nameOf(email),
      email,
      courseTitle: contact.courseTitle ?? "",
      unread: 0,
      starred: false,
      archived: false,
      messages: [],
      link: { email, contactId: contact.id, as: contact.name },
    };
    c.messages.push({ id: `m-${Date.now().toString(36)}`, from: "them", body, at: now(), attachment: file ? { name: file.name, size: file.size } : undefined });
    c.unread += 1;
    c.archived = false;
    putItem(LINKED_TRAINER, "conversations", c);
    notifyTrainer({ title: "New message", body: `${c.learnerName}: ${body.slice(0, 80)}`, href: `/studio/messages?c=${encodeURIComponent(id)}`, kind: "message" });
  });
}

/* ------------------------------------------------------------------ trainer → learner */

export function pushLearnerNotice(email: string, n: { title: string; body: string; topic: string; icon: string; href: string }) {
  safely(() => {
    getDb().prepare("INSERT INTO learner_inbox (email, title, body, topic, icon, href, at_ms) VALUES (?, ?, ?, ?, ?, ?, ?)").run(email, n.title, n.body, n.topic, n.icon, n.href, Date.now());
  });
}

/** Trainer replied in a bridged conversation: deliver it to the learner's chat. */
export function onTrainerMessage(conversation: StudioConversation & { link?: { email: string; contactId: string; as: string } }, body: string, file?: { name: string; size: number }) {
  if (!conversation.link) return;
  const { email, contactId, as } = conversation.link;
  safely(() => {
    getDb()
      .prepare("INSERT INTO learner_messages (email, contact_id, from_me, author, body, file_name, file_size, at_ms) VALUES (?, ?, 0, ?, ?, ?, ?, ?)")
      .run(email, contactId, as, body || (file ? `Sent a file: ${file.name}` : ""), null, null, Date.now());
    pushLearnerNotice(email, { title: "New Message from Instructor", body: `${as}: ${body.slice(0, 90)}`, topic: "messages", icon: "message", href: `/learn/messages?c=${encodeURIComponent(contactId)}` });
  });
}

export function isLinkedContact(email: string, contactId: string) {
  try {
    return !!getItem(LINKED_TRAINER, "conversations", conversationId(email, contactId));
  } catch {
    return false;
  }
}

/** Trainer graded (or asked for a revision on) a bridged submission. */
export function onGraded(s: StudioSubmission, a: StudioAssignment | null) {
  if (!s.id.startsWith("lks-")) return;
  const [learnerCourseId, assignmentId] = (a?.id ?? s.assignmentId).replace(/^lk-/, "").split("~");
  const course = getCourse(learnerCourseId);
  const found = course && assignmentId ? findAssignment(course, assignmentId) : null;
  const href = found ? `/learn/courses/${learnerCourseId}/modules/${found.mod.id}/assignment` : "/learn/assignments";
  const title = a?.title ?? "Your assignment";
  if (s.status === "Graded") pushLearnerNotice(s.email, { title: "Assignment Graded", body: `"${title}" has been graded. Score: ${s.marks}/${a?.totalMarks ?? 100}.`, topic: "assignments", icon: "assignment", href });
  else if (s.status === "Revision") pushLearnerNotice(s.email, { title: "Revision Requested", body: `Your instructor asked for changes to "${title}".`, topic: "assignments", icon: "reminder", href });
}

export function onReviewReply(r: StudioReview & { link?: { email: string; courseId: string } }) {
  if (!r.link || !r.reply) return;
  pushLearnerNotice(r.link.email, { title: "Instructor Replied to Your Review", body: r.reply.body.slice(0, 120), topic: "courses", icon: "message", href: `/learn/courses/${r.link.courseId}` });
}

/** A certificate issued by the instructor to a signed-up learner. */
export function onCertificateIssued(learnerEmail: string, courseTitle: string, certificateId: string) {
  pushLearnerNotice(learnerEmail, { title: "Certificate Earned", body: `Congratulations! Your certificate for "${courseTitle}" (${certificateId}) has been issued.`, topic: "assignments", icon: "certificate", href: "/learn/certificates" });
}
