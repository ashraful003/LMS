import { NextResponse } from "next/server";
import { learnerHref, recommendedCourses } from "@/lib/learner/catalog";
import { bad, readJson, requireLearner } from "@/lib/server/learnerApi";
import { enroll } from "@/lib/server/learnerRepository";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const { learner, error } = requireLearner();
  if (error) return error;
  const body = await readJson(request);
  const course = recommendedCourses.find((c) => c.id === body?.courseId);
  if (!course) return bad("Course not found.", 404);
  enroll(learner.email, course.id);
  return NextResponse.json({ enrolled: true, href: learnerHref.course(course.id) }, { status: 201 });
}
