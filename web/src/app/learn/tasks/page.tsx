import { MyTasks } from "@/components/learner/screens/MyTasks";
import { loadLearner } from "@/lib/server/learnerPage";

export const dynamic = "force-dynamic";

export default function MyTasksPage() {
  loadLearner("/learn/tasks");
  return <MyTasks />;
}
