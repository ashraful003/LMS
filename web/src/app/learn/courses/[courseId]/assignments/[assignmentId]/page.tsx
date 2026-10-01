import { notFound } from "next/navigation";
import { AssignmentDetail } from "@/components/learn/AssignmentDetail";
import { assignment, getCourse } from "@/lib/data/learnCourse";
import { ATTEMPTS_ALLOWED } from "@/lib/assignmentSubmission";
import { currentUserEmail } from "@/lib/server/currentUser";
import { getSubmission } from "@/lib/server/submissionRepository";

export const dynamic = "force-dynamic";

export default function AssignmentPage({ params }: { params: { courseId: string; assignmentId: string } }) {
  const course = getCourse(params.courseId);
  if (!course || params.assignmentId !== assignment.id) notFound();

  const { submission, attemptsUsed } = getSubmission(currentUserEmail(), course.id, assignment.id);

  return <AssignmentDetail course={course} initial={{ submission, attemptsUsed, attemptsAllowed: ATTEMPTS_ALLOWED }} />;
}
