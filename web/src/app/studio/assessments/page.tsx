import { QuestionBank } from "@/components/studio/screens/QuestionBank";
import { courseOr404, requireStudioTrainer } from "@/lib/server/studioPage";
import { loadKind } from "@/lib/server/studioRepository";
import { examLites } from "@/lib/server/studioAssess";

export const dynamic = "force-dynamic";

export default function QuestionBankPage() {
  const trainer = requireStudioTrainer("/studio/assessments");
  const course = courseOr404(trainer.email, "web-dev-bootcamp");
  const courses = loadKind(trainer.email, "courses").filter((c) => c.status !== "Archived");
  const quizCount = course.modules.flatMap((m) => m.lessons).filter((l) => l.type === "Quiz" && l.status === "Published").length;
  return <QuestionBank course={course} courses={courses.map((c) => ({ id: c.id, title: c.title }))} questions={loadKind(trainer.email, "questions")} exams={examLites(trainer.email)} quizCount={quizCount} />;
}
