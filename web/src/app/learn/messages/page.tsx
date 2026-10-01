import { Messages } from "@/components/learner/screens/Messages";
import { loadLearner } from "@/lib/server/learnerPage";

export const dynamic = "force-dynamic";

export default function MessagesPage() {
  loadLearner("/learn/messages");
  return <Messages />;
}
