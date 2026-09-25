import { AppShell } from "@/components/layout/AppShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { StatCard } from "@/components/cards/StatCard";
import { ProgressListCard } from "@/components/cards/ProgressListCard";
import { CompliancePanelCard } from "@/components/cards/CompliancePanelCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { SessionsTableCard } from "@/components/cards/SessionsTableCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { RankedProgressCard } from "@/components/cards/RankedProgressCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { orgBannerStats } from "@/lib/data/shared";
import {
  dashboardStats,
  departmentLearningProgress,
  complianceTraining,
  learningPlanOverview,
  upcomingSessions,
  pendingApprovals,
  recentEmployeeActivity,
  topPerformingDepartments,
  announcements,
  dashboardQuickActions,
} from "@/lib/data/dashboard";

export default function DashboardPage() {
  return (
    <AppShell screenLabel="Screen 1">
      <PageBanner
        heading="Welcome back, HR-L&D Manager"
        emoji="👋"
        description="Manage employee learning, compliance, and performance at Acme Corp Learning Hub."
        stats={orgBannerStats}
        sideText="Investing in people today for a brighter tomorrow."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <ProgressListCard title="Department Learning Progress" items={departmentLearningProgress} />
        <CompliancePanelCard title="Mandatory Compliance Training" rows={complianceTraining} />
        <DonutOverviewCard
          title="Learning Plan Overview"
          centerLabel="Employees"
          centerValue="650"
          data={learningPlanOverview}
          callout={{ text: "42 new learning plan assignments this month", trendLabel: "+18%" }}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <SessionsTableCard title="Upcoming Training Sessions" rows={upcomingSessions} />
        <FeedCard title="Pending Approvals / Requests" items={pendingApprovals} />
        <QuickActionsCard actions={dashboardQuickActions} />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <FeedCard title="Recent Employee Activity" items={recentEmployeeActivity} />
        <RankedProgressCard title="Top Performing Departments" items={topPerformingDepartments} />
        <FeedCard title="Announcements" items={announcements} />
      </div>
    </AppShell>
  );
}
