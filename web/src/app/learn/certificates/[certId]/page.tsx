import { notFound } from "next/navigation";
import { CertificateDetails } from "@/components/learner/screens/Certificates";
import { getCertificate } from "@/lib/learner/content";
import { loadLearner } from "@/lib/server/learnerPage";

export const dynamic = "force-dynamic";

export default async function CertificateDetailsPage({ params }: { params: { certId: string } }) {
  const cert = getCertificate(params.certId);
  if (!cert) notFound();
  await loadLearner(`/learn/certificates/${cert.id}`);
  return <CertificateDetails certId={cert.id} />;
}
