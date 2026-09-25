import { AppShell } from "@/components/layout/AppShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { ProgressListCard } from "@/components/cards/ProgressListCard";
import { RankedProgressCard } from "@/components/cards/RankedProgressCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { DepartmentDirectoryCard } from "@/components/tables/DepartmentDirectoryCard";
import { orgBannerStats } from "@/lib/data/shared";
import {
  departmentStats,
  departments,
  departmentDistribution,
  departmentLearningProgress,
  topPerformingDepartments,
  recentDepartmentUpdates,
  departmentQuickActions,
} from "@/lib/data/departments";

export default function DepartmentsPage() {
  return (
    <AppShell screenLabel="Screen 4">
      <PageBanner
        heading="Departments"
        badge="Organization Admin / HR-L&D — Screen 4"
        description="Manage departments, department heads, employee counts, learning progress, and departmental performance across the organization."
        stats={orgBannerStats}
        sideText="Investing in people today for a brighter tomorrow."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
        {departmentStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DepartmentDirectoryCard departments={departments} />
        </div>
        <DonutOverviewCard
          title="Department Distribution"
          centerLabel="Employees"
          centerValue="860"
          data={departmentDistribution}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <ProgressListCard title="Department Learning Progress" items={departmentLearningProgress} />
        <RankedProgressCard title="Top Performing Departments" items={topPerformingDepartments} />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <FeedCard title="Recent Department Updates" items={recentDepartmentUpdates} />
        <QuickActionsCard actions={departmentQuickActions} />
      </div>
    </AppShell>
  );
}
