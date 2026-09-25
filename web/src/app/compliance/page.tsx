import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { ViewAllLink } from "@/components/common/Card";
import { FeedCard } from "@/components/cards/FeedCard";
import { RankedProgressCard } from "@/components/cards/RankedProgressCard";
import { UpcomingTrainingDeadlinesCard } from "@/components/cards/UpcomingTrainingDeadlinesCard";
import { PendingAcknowledgementsCard } from "@/components/cards/PendingAcknowledgementsCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { ComplianceTrainingDirectoryCard } from "@/components/tables/ComplianceTrainingDirectoryCard";
import {
  complianceStats,
  mandatoryTrainings,
  complianceStatusDistribution,
  recentComplianceUpdates,
  atRiskDepartments,
  upcomingTrainingDeadlines,
  pendingAcknowledgements,
  complianceQuickActions,
} from "@/lib/data/compliance";

export default function CompliancePage() {
  return (
    <AppShell screenLabel="Screen 14" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 14"
        heading="Compliance & Mandatory Training"
        description="Monitor policy compliance, required learning, and readiness across the organization."
        sideText="Better compliance builds safer people, stronger organizations."
        sideTextUnderline
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {complianceStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="flex flex-col gap-5 lg:col-span-2">
          <ComplianceTrainingDirectoryCard trainings={mandatoryTrainings} />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <RankedProgressCard title="At-Risk Departments" items={atRiskDepartments} columnLabel="Completion Rate" />
            <UpcomingTrainingDeadlinesCard title="Upcoming Deadlines" items={upcomingTrainingDeadlines} />
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Compliance Status Distribution"
            centerLabel="Compliant"
            centerValue="89%"
            data={complianceStatusDistribution}
            headerAction={<ViewAllLink label="View Details" />}
          />
          <FeedCard title="Recent Compliance Updates" items={recentComplianceUpdates} />
          <PendingAcknowledgementsCard title="Pending Acknowledgements" items={pendingAcknowledgements} />
          <QuickActionsCard actions={complianceQuickActions} />
        </div>
      </div>
    </AppShell>
  );
}
