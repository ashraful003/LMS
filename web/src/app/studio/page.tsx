import { Dashboard } from "@/components/studio/screens/Dashboard";
import { loadStudioPage } from "@/lib/server/studioPage";

export const dynamic = "force-dynamic";

export default function TrainerDashboardPage() {
  const { data } = loadStudioPage("/studio");
  return <Dashboard data={data} />;
}
