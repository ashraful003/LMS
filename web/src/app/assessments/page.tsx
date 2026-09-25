import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { UpcomingDeadlinesCard } from "@/components/cards/UpcomingDeadlinesCard";
import { MultiLineChartCard } from "@/components/cards/MultiLineChartCard";
import { RankedProgressCard } from "@/components/cards/RankedProgressCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { AssessmentDirectoryCard } from "@/components/tables/AssessmentDirectoryCard";
import {
  assessmentStats,
  assessments,
  assessmentTypeDistribution,
  recentAssessmentUpdates,
  upcomingDeadlines,
  passRateTrendLabels,
  passRateTrendSeries,
  topPerformingAssessments,
  assessmentQuickActions,
} from "@/lib/data/assessments";

export default function AssessmentsPage() {
  return (
    <AppShell screenLabel="Screen 9" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 9"
        heading="Assessments"
        description="Manage quizzes, assignments, exams, evaluation rules, results, and learner performance across the organization."
        sideText="Investing in people today for a brighter tomorrow."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {assessmentStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="flex flex-col gap-5 lg:col-span-2">
          <AssessmentDirectoryCard assessments={assessments} />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <UpcomingDeadlinesCard title="Upcoming Deadlines" items={upcomingDeadlines} />
            <MultiLineChartCard
              title="Pass Rate Trend"
              currentValue="78%"
              labels={passRateTrendLabels}
              series={passRateTrendSeries}
            />
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Assessment Type Distribution"
            centerLabel="Assessments"
            centerValue="128"
            data={assessmentTypeDistribution}
          />
          <FeedCard title="Recent Assessment Updates" items={recentAssessmentUpdates} />
          <RankedProgressCard
            title="Top Performing Assessments"
            items={topPerformingAssessments}
            rowLabel="Assessment"
            columnLabel="Pass Rate"
          />
          <QuickActionsCard actions={assessmentQuickActions} />
        </div>
      </div>
    </AppShell>
  );
}
