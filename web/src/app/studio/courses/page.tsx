import { MyCourses } from "@/components/studio/screens/MyCourses";
import { loadStudioPage } from "@/lib/server/studioPage";

export const dynamic = "force-dynamic";

export default function TrainerCoursesPage() {
  const { data } = loadStudioPage("/studio/courses");
  return <MyCourses data={data} />;
}
