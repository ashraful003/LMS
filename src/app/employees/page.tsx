import { AppShell } from "@/components/layout/AppShell";
import { PageBanner } from "@/components/layout/PageBanner";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { MiniBarChartCard } from "@/components/cards/MiniBarChartCard";
import { OnboardingProgressCard } from "@/components/cards/OnboardingProgressCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { EmployeeDirectoryCard } from "@/components/tables/EmployeeDirectoryCard";
import { orgBannerStats } from "@/lib/data/shared";
import {
  employeeStats,
  employees,
  employeeStatusDistribution,
  recentInvitations,
  recentlyActiveEmployees,
  newEmployeesByWeek,
  onboardingProgress,
  employeeQuickActions,
} from "@/lib/data/employees";

export default function EmployeesPage() {
  return (
    <AppShell screenLabel="Screen 2">
      <PageBanner
        heading="Employees"
        description="Manage employee accounts, roles, enrollments, and learning access across the organization."
        stats={orgBannerStats}
        sideText="Investing in people today for a brighter tomorrow."
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
        {employeeStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <EmployeeDirectoryCard employees={employees} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Employee Status Distribution"
            centerLabel="Employees"
            centerValue="860"
            data={employeeStatusDistribution}
          />
          <FeedCard title="Recent Invitations / Approvals" items={recentInvitations} />
          <FeedCard title="Recently Active Employees" items={recentlyActiveEmployees} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <MiniBarChartCard
          title="New Employees This Month"
          value="24"
          trendLabel="+33% from last month"
          data={newEmployeesByWeek}
        />
        <OnboardingProgressCard
          newThisMonth={24}
          data={onboardingProgress}
          completionPercent={75}
        />
        <QuickActionsCard actions={employeeQuickActions} />
      </div>
    </AppShell>
  );
}
