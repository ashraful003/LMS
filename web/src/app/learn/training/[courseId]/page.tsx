import { CoursePlayer } from "@/components/lms/player/CoursePlayer";
import { loadLearner } from "@/lib/server/learnerPage";

export const dynamic = "force-dynamic";

export default function TrainingPlayerPage({ params, searchParams }: { params: { courseId: string }; searchParams: { segment?: string } }) {
  loadLearner(`/learn/training/${params.courseId}`);
  return <CoursePlayer courseId={params.courseId} initialSegment={searchParams.segment} />;
}
