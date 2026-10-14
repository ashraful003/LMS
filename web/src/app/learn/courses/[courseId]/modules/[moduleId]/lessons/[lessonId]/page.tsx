import { notFound, redirect } from "next/navigation";
import { AudioLesson, ReadingLesson, VideoLesson } from "@/components/learner/screens/LessonScreen";
import { LessonQuiz } from "@/components/learner/screens/QuizScreens";
import { getCourse, getLesson, getModule, learnerHref } from "@/lib/learner/catalog";
import { lessonState } from "@/lib/learner/progress";
import { getEnrichedCourse, isEnrolled } from "@/lib/server/learnerRepository";
import { loadLearner } from "@/lib/server/learnerPage";
import { showModuleCompletedFirst, showModuleOverviewFirst } from "@/lib/server/moduleGate";

export const dynamic = "force-dynamic";

export default function LessonPage({ params }: { params: { courseId: string; moduleId: string; lessonId: string } }) {
  const course = getEnrichedCourse(params.courseId) ?? getCourse(params.courseId);
  const mod = course && getModule(course, params.moduleId);
  const lesson = mod && getLesson(mod, params.lessonId);
  if (!course || !mod || !lesson) notFound();
  const { learner, snap } = loadLearner(learnerHref.lesson(course.id, mod.id, lesson.id));
  if (!isEnrolled(snap, course.id)) notFound();
  showModuleCompletedFirst(learner.email, snap, course, mod);
  showModuleOverviewFirst(learner.email, snap, course, mod);
  // Locked lessons can't be opened by typing the URL — back to the module to finish the earlier lessons.
  if (lessonState(snap, course, mod, lesson) === "locked") redirect(learnerHref.mod(course.id, mod.id));

  const props = { courseId: course.id, moduleId: mod.id, lessonId: lesson.id, snap, initialCourse: course };
  if (lesson.kind === "assignment") redirect(learnerHref.assignment(course.id, mod.id));
  if (lesson.kind === "quiz") return <LessonQuiz {...props} />;
  if (lesson.kind === "audio") return <AudioLesson {...props} />;
  if (lesson.kind === "reading") return <ReadingLesson {...props} />;
  return <VideoLesson {...props} />;
}
