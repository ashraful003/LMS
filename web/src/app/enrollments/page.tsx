import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { MultiLineChartCard } from "@/components/cards/MultiLineChartCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { Select } from "@/components/common/Select";
import { EnrollmentDirectoryCard } from "@/components/tables/EnrollmentDirectoryCard";
import { PendingEnrollmentRequestsCard } from "@/components/tables/PendingEnrollmentRequestsCard";
import { RankedTableCard } from "@/components/tables/RankedTableCard";
import { orgBannerStatsWithTagline } from "@/lib/data/shared";
import {
  enrollmentStats,
  enrollments,
  enrollmentStatusDistribution,
  recentEnrollmentUpdates,
  pendingEnrollmentRequests,
  enrollmentTrendLabels,
  enrollmentTrendSeries,
  topAssignedCourses,
  enrollmentQuickActions,
} from "@/lib/data/enrollments";

export default function EnrollmentsPage() {
  return (
    <AppShell screenLabel="Screen 17" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 17"
        heading="Enrollments & Assignments"
        description="Manage enrollment requests, assignments, approvals, and learning participation across the organization."
        stats={orgBannerStatsWithTagline("Learning for a stronger tomorrow.")}
        sideLines={["Learning", "People Forward"]}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {enrollmentStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <EnrollmentDirectoryCard enrollments={enrollments} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Enrollment Status Distribution"
            centerLabel="Enrollments"
            centerValue="1,284"
            data={enrollmentStatusDistribution}
          />
          <FeedCard title="Recent Enrollment Updates" items={recentEnrollmentUpdates} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-5">
        <div className="sm:col-span-2 2xl:col-span-2">
          <PendingEnrollmentRequestsCard title="Pending Enrollment Requests" items={pendingEnrollmentRequests} />
        </div>
        <MultiLineChartCard
          title="Enrollment Trend"
          labels={enrollmentTrendLabels}
          series={enrollmentTrendSeries}
          headerAction={<Select options={["Last 6 Months", "Last 3 Months", "Last 12 Months"]} className="w-36" />}
        />
        <RankedTableCard title="Top Assigned Courses" rows={topAssignedCourses} rowLabel="Course / Program" valueLabel="Enrollments" />
        <QuickActionsCard actions={enrollmentQuickActions} />
      </div>
    </AppShell>
  );
}
