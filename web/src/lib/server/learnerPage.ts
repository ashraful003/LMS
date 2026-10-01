import "server-only";
import { redirect } from "next/navigation";
import { currentLearner, getSnapshot } from "./learnerRepository";

/** Signed-in learner + their saved progress for a /learn page (the middleware already keeps other roles out). */
export function loadLearner(path: string) {
  const learner = currentLearner();
  if (!learner) redirect(`/login?next=${encodeURIComponent(path)}`);
  return { learner, snap: getSnapshot(learner.email) };
}
