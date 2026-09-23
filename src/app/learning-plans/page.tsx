import { AppShell } from "@/components/layout/AppShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { ProgressListCard } from "@/components/cards/ProgressListCard";
import { RankedProgressCard } from "@/components/cards/RankedProgressCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { LearningPlanDirectoryCard } from "@/components/tables/LearningPlanDirectoryCard";
import { orgBannerStats } from "@/lib/data/shared";
import {
  learningPlanStats,
  learningPlans,
  learningPlanDistribution,
  departmentPlanProgress,
  topPerformingLearningPlans,
  recentPlanUpdates,
  learningPlanQuickActions,
} from "@/lib/data/learningPlans";

export default function LearningPlansPage() {
  return (
    <AppShell screenLabel="Screen 5">
      <PageBanner
        heading="Learning Plans"
        badge="Organization Admin / HR-L&D — Screen 5"
        description="Manage learning plans, assignments, department-based plans, progress, and completion across the organization."
        stats={orgBannerStats}
        sideText="Investing in people today for a brighter tomorrow."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {learningPlanStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <LearningPlanDirectoryCard plans={learningPlans} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Learning Plan Distribution"
            centerLabel="Assigned Employees"
            centerValue="672"
            data={learningPlanDistribution}
          />
          <FeedCard title="Recent Plan Updates" items={recentPlanUpdates} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <ProgressListCard title="Department Plan Progress" items={departmentPlanProgress} />
        <RankedProgressCard title="Top Performing Learning Plans" items={topPerformingLearningPlans} rowLabel="Learning Plan" />
        <QuickActionsCard actions={learningPlanQuickActions} />
      </div>
    </AppShell>
  );
}
