import { QuizPlayer } from "@/components/lms/quiz/QuizPlayer";
import { loadLearner } from "@/lib/server/learnerPage";

export const dynamic = "force-dynamic";

export default function QuizPage({ params }: { params: { courseId: string; quizId: string } }) {
  loadLearner(`/learn/training/${params.courseId}/quiz/${params.quizId}`);
  return <QuizPlayer courseId={params.courseId} quizId={params.quizId} />;
}
