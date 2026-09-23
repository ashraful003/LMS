import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { ComboChartCard } from "@/components/cards/ComboChartCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { Select } from "@/components/common/Select";
import { orgBannerStatsWithTagline } from "@/lib/data/shared";
import { FeedbackDirectoryCard } from "@/components/tables/FeedbackDirectoryCard";
import { StarRatedTableCard } from "@/components/tables/StarRatedTableCard";
import {
  feedbackStats,
  feedbackSurveys,
  feedbackTypeDistribution,
  recentFeedbackUpdates,
  topRatedCourses,
  trainerFeedbackSummary,
  responseTrendLabels,
  responseTrendBars,
  responseTrendLine,
  feedbackQuickActions,
} from "@/lib/data/feedback";

export default function FeedbackPage() {
  return (
    <AppShell screenLabel="Screen 15" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 15"
        heading="Feedback & Surveys"
        description="Manage learner feedback, post-training surveys, course ratings, trainer reviews, and improvement insights across the organization."
        stats={orgBannerStatsWithTagline("A feedback-driven culture builds better learning experiences")}
        sideLines={["Listen", "Learn", "Improve", "Stronger People", "Brighter Tomorrow"]}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {feedbackStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <FeedbackDirectoryCard surveys={feedbackSurveys} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Feedback Type Distribution"
            centerLabel="Responses"
            centerValue="2,468"
            data={feedbackTypeDistribution}
          />
          <FeedCard title="Recent Feedback Updates" items={recentFeedbackUpdates} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4">
        <StarRatedTableCard title="Top Rated Courses" rows={topRatedCourses} nameLabel="Course Name" />
        <StarRatedTableCard title="Trainer Feedback Summary" rows={trainerFeedbackSummary} nameLabel="Trainer Name" />
        <div className="sm:col-span-2 2xl:col-span-2">
          <ComboChartCard
            title="Response Trend"
            labels={responseTrendLabels}
            bars={responseTrendBars}
            line={responseTrendLine}
            barMax={500}
            headerAction={<Select options={["Last 6 Months", "Last 3 Months", "Last 12 Months"]} className="w-40" />}
          />
        </div>
      </div>

      <QuickActionsCard actions={feedbackQuickActions} layout="list" columns={4} />
    </AppShell>
  );
}
