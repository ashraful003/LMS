import { notFound } from "next/navigation";
import { CourseDetails } from "@/components/learner/screens/CourseDetails";
import { getCourse } from "@/lib/learner/catalog";
import { isEnrolled, listReviews } from "@/lib/server/learnerRepository";
import { loadLearner } from "@/lib/server/learnerPage";

export const dynamic = "force-dynamic";

export default function CourseDetailsPage({ params }: { params: { courseId: string } }) {
  const course = getCourse(params.courseId);
  if (!course) notFound();
  const { learner, snap } = loadLearner(`/learn/courses/${course.id}`);
  return <CourseDetails courseId={course.id} snap={snap} enrolled={isEnrolled(snap, course.id)} reviews={listReviews(course.id)} email={learner.email} />;
}
