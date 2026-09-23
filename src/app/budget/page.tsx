import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { BudgetOverviewCard } from "@/components/cards/BudgetOverviewCard";
import { HorizontalBarChartCard } from "@/components/cards/HorizontalBarChartCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { ComboChartCard } from "@/components/cards/ComboChartCard";
import { TopInsightsCard } from "@/components/cards/TopInsightsCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { UpcomingPaymentsCard } from "@/components/cards/UpcomingPaymentsCard";
import { BudgetRequestDirectoryCard } from "@/components/tables/BudgetRequestDirectoryCard";
import { orgBannerStatsWithTagline } from "@/lib/data/shared";
import {
  budgetStats,
  budgetSpentPercent,
  budgetRemainingPercent,
  departmentSpend,
  monthlySpendLabels,
  monthlySpendBars,
  budgetDistribution,
  recentExpenseActivity,
  budgetRequests,
  upcomingPayments,
  topBudgetInsights,
  budgetQuickActions,
} from "@/lib/data/budget";

const currency = (v: number) => `$${v.toLocaleString()}`;

export default function BudgetPage() {
  return (
    <AppShell screenLabel="Screen 21" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 21"
        heading="Budget & Training Spend"
        description="Track training budgets, spending, expense requests, and cost-saving opportunities across the organization."
        stats={orgBannerStatsWithTagline("A more skilled tomorrow, together.")}
        sideLines={["Invest in", "People Today", "Build a Stronger", "Tomorrow"]}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {budgetStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <BudgetOverviewCard
        spentLabel="$164,500"
        spentPercent={budgetSpentPercent}
        remainingLabel="$85,500"
        remainingPercent={budgetRemainingPercent}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <BudgetRequestDirectoryCard requests={budgetRequests} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Budget Distribution"
            centerLabel="Total Spent"
            centerValue="$164,500"
            data={budgetDistribution}
          />
          <FeedCard title="Recent Expense Activity" items={recentExpenseActivity} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-5">
        <HorizontalBarChartCard
          title="Training Spend by Department"
          data={departmentSpend}
          max={45000}
          hideAxis
          formatValue={currency}
        />
        <div className="sm:col-span-2 2xl:col-span-2">
          <ComboChartCard
            title="Monthly Spend Trend: Budgeted vs. Actual"
            labels={monthlySpendLabels}
            bars={monthlySpendBars}
            barMax={25000}
          />
        </div>
        <UpcomingPaymentsCard items={upcomingPayments} />
        <QuickActionsCard actions={budgetQuickActions} title="Quick Actions" />
      </div>

      <TopInsightsCard items={topBudgetInsights} />
    </AppShell>
  );
}
