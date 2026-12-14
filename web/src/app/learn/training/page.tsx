import { MyTraining } from "@/components/lms/MyTraining";
import { loadLearner } from "@/lib/server/learnerPage";

export const dynamic = "force-dynamic";

export default function MyTrainingPage() {
  loadLearner("/learn/training");
  return <MyTraining />;
}
