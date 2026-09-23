import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { ReportFiltersCard } from "@/components/cards/ReportFiltersCard";
import { ComboChartCard } from "@/components/cards/ComboChartCard";
import { HorizontalBarChartCard } from "@/components/cards/HorizontalBarChartCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { BarChartCard } from "@/components/cards/BarChartCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { TopInsightsCard } from "@/components/cards/TopInsightsCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { CoursePerformanceCard } from "@/components/tables/CoursePerformanceCard";
import {
  reportStats,
  learningPerformanceLabels,
  learningPerformanceBars,
  learningPerformanceLine,
  departmentCompletionComparison,
  reportDistribution,
  trainingHoursByMonth,
  coursePerformance,
  recentReportActivity,
  topInsights,
  reportQuickActions,
} from "@/lib/data/reports";

export default function ReportsPage() {
  return (
    <AppShell screenLabel="Screen 11" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 11"
        heading="Reports"
        description="Analyze learning, compliance, participation, course performance, and departmental training outcomes across the organization."
        sideText="Insights today for a brighter tomorrow."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {reportStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <ReportFiltersCard />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <ComboChartCard
          title="Learning Performance Overview"
          labels={learningPerformanceLabels}
          bars={learningPerformanceBars}
          line={learningPerformanceLine}
          barMax={500}
        />
        <HorizontalBarChartCard
          title="Department Completion Comparison"
          legendLabel="Completion Rate"
          data={departmentCompletionComparison}
        />
        <DonutOverviewCard
          title="Report Distribution"
          centerLabel="Reports"
          centerValue="156"
          data={reportDistribution}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4">
        <BarChartCard title="Training Hours by Month" legendLabel="Training Hours" data={trainingHoursByMonth} max={2000} />
        <div className="sm:col-span-2 2xl:col-span-2">
          <CoursePerformanceCard title="Course Performance" rows={coursePerformance} />
        </div>
        <FeedCard title="Recent Report Activity" items={recentReportActivity} />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TopInsightsCard items={topInsights} />
        </div>
        <QuickActionsCard actions={reportQuickActions} layout="list" />
      </div>
    </AppShell>
  );
}
