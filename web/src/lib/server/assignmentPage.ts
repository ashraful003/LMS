import "server-only";
import { notFound } from "next/navigation";
import { getCourse, getModule } from "@/lib/learner/catalog";
import { isEnrolled } from "./learnerRepository";
import { loadLearner } from "./learnerPage";
import { showModuleCompletedFirst, showModuleOverviewFirst } from "./moduleGate";

/** Course + module + assignment for an /assignment page, or 404. */
export function loadAssignment(params: { courseId: string; moduleId: string }, path: string) {
  const course = getCourse(params.courseId);
  const mod = course && getModule(course, params.moduleId);
  if (!course || !mod?.assignment) notFound();
  const { learner, snap } = loadLearner(path);
  if (!isEnrolled(snap, course.id)) notFound();
  showModuleCompletedFirst(learner.email, snap, course, mod);
  showModuleOverviewFirst(learner.email, snap, course, mod);
  return { learner, snap, course, mod, assignment: mod.assignment };
}
