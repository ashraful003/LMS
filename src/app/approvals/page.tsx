import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { ViewAllLink } from "@/components/common/Card";
import { FeedCard } from "@/components/cards/FeedCard";
import { ComboChartCard } from "@/components/cards/ComboChartCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { UrgentRequestsCard } from "@/components/cards/UrgentRequestsCard";
import { PendingByCategoryCard } from "@/components/cards/PendingByCategoryCard";
import { ApprovalDirectoryCard } from "@/components/tables/ApprovalDirectoryCard";
import { orgBannerStatsWithTagline } from "@/lib/data/shared";
import {
  approvalStats,
  approvalRequests,
  approvalStatusDistribution,
  recentApprovalActivity,
  urgentRequests,
  approvalTrendLabels,
  approvalTrendBars,
  pendingByCategory,
  approvalQuickActions,
} from "@/lib/data/approvals";

export default function ApprovalsPage() {
  return (
    <AppShell screenLabel="Screen 20" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 20"
        heading="Approval Center"
        description="Review, approve, reject, and track training, learning, and compliance requests across the organization."
        stats={orgBannerStatsWithTagline("A more skilled tomorrow, together.")}
        sideLines={["Plan today", "Build skills tomorrow", "Stronger together"]}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {approvalStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ApprovalDirectoryCard requests={approvalRequests} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Approval Status Distribution"
            centerLabel="Pending"
            centerValue="24"
            data={approvalStatusDistribution}
            headerAction={<ViewAllLink label="View Details" />}
          />
          <FeedCard title="Recent Approval Activity" items={recentApprovalActivity} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-5">
        <UrgentRequestsCard title="Urgent Requests" items={urgentRequests} />
        <div className="sm:col-span-2 2xl:col-span-2">
          <ComboChartCard
            title="Approval Trend (Last 6 Weeks)"
            labels={approvalTrendLabels}
            bars={approvalTrendBars}
            barMax={40}
          />
        </div>
        <QuickActionsCard actions={approvalQuickActions} layout="list" />
        <PendingByCategoryCard title="Pending by Category" items={pendingByCategory} />
      </div>
    </AppShell>
  );
}
