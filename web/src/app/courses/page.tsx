import { AppShell } from "@/components/layout/AppShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { LineChartCard } from "@/components/cards/LineChartCard";
import { RankedProgressCard } from "@/components/cards/RankedProgressCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { CourseDirectoryCard } from "@/components/tables/CourseDirectoryCard";
import { orgBannerStats } from "@/lib/data/shared";
import {
  courseStats,
  courses,
  courseFormatDistribution,
  courseCompletionTrend,
  topPerformingCourses,
  recentCourseUpdates,
  courseQuickActions,
} from "@/lib/data/courses";

export default function CoursesPage() {
  return (
    <AppShell screenLabel="Screen 6">
      <PageBanner
        heading="Courses"
        badge="Organization Admin / HR-L&D — Screen 6"
        description="Manage course catalog, enrollments, completion, formats, and learning performance across the organization."
        stats={orgBannerStats}
        sideText="Investing in people today for a brighter tomorrow."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {courseStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CourseDirectoryCard courses={courses} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Course Format Distribution"
            centerLabel="Courses"
            centerValue="142"
            data={courseFormatDistribution}
          />
          <FeedCard title="Recent Course Updates" items={recentCourseUpdates} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <LineChartCard title="Course Completion Trend" currentValue="76%" data={courseCompletionTrend} />
        <RankedProgressCard title="Top Performing Courses" items={topPerformingCourses} rowLabel="Course" />
        <QuickActionsCard actions={courseQuickActions} />
      </div>
    </AppShell>
  );
}
