import { TrainerNotifications } from "@/components/studio/screens/Extras";
import { requireStudioTrainer } from "@/lib/server/studioPage";
import { loadKind } from "@/lib/server/studioRepository";

export const dynamic = "force-dynamic";

export default function TrainerNotificationsPage() {
  const trainer = requireStudioTrainer("/studio/notifications");
  return <TrainerNotifications notifications={loadKind(trainer.email, "notifications")} />;
}
