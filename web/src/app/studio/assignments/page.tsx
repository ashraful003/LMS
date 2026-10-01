import { Assignments } from "@/components/studio/screens/Assignments";
import { courseOr404, requireStudioTrainer } from "@/lib/server/studioPage";
import { getItem, loadKind } from "@/lib/server/studioRepository";

export const dynamic = "force-dynamic";

export default function AssignmentsPage({ searchParams }: { searchParams: { course?: string; edit?: string } }) {
  const trainer = requireStudioTrainer("/studio/assignments");
  const editing = searchParams.edit ? getItem(trainer.email, "assignments", searchParams.edit) : null;
  const course = courseOr404(trainer.email, editing?.courseId ?? searchParams.course ?? "web-dev-bootcamp");
  const submissions = loadKind(trainer.email, "submissions");
  const assignments = loadKind(trainer.email, "assignments")
    .filter((a) => a.courseId === course.id)
    .sort((a, b) => b.dueDate.localeCompare(a.dueDate))
    .map((a) => {
      const subs = submissions.filter((s) => s.assignmentId === a.id);
      return { ...a, submitted: subs.length, pending: subs.filter((s) => s.status === "Pending" || s.status === "Late").length };
    });
  const courses = loadKind(trainer.email, "courses").filter((c) => c.status !== "Archived").map((c) => ({ id: c.id, title: c.title }));
  return <Assignments key={`${course.id}-${editing?.id ?? "new"}`} course={course} courses={courses} assignments={assignments} editing={editing} />;
}
