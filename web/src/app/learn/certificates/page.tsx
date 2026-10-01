import { MyCertificates } from "@/components/learner/screens/Certificates";
import { loadLearner } from "@/lib/server/learnerPage";

export const dynamic = "force-dynamic";

export default function MyCertificatesPage() {
  loadLearner("/learn/certificates");
  return <MyCertificates />;
}
