import { AppShell } from "@/components/layout/AppShell";
import { SupportHeroBanner } from "@/components/layout/SupportHeroBanner";
import { StatCard } from "@/components/cards/StatCard";
import { RevenueAnalyticsCard } from "@/components/cards/RevenueAnalyticsCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { OrganizationBillingOverviewCard } from "@/components/tables/OrganizationBillingOverviewCard";
import { RecentTransactionsCard } from "@/components/tables/RecentTransactionsCard";
import {
  platformBillingStats,
  monthlyRevenueLabels,
  monthlyRevenueValues,
  revenueByPlan,
  collectionsSummary,
  collectionsByMonth,
  orgBillingRows,
  recentTransactions,
  recentInvoicePaymentActivity,
  outstandingBalances,
  upcomingRenewals,
} from "@/lib/data/platformBilling";

export default function PlatformBillingRevenuePage() {
  return (
    <AppShell
      screenLabel="Screen 15"
      searchPlaceholder="Search organizations, users, sessions, or anything..."
      navVariant="platform"
      showHeaderTitle={false}
      sidebarFooter={["Better learning for a brighter tomorrow.", "Proshikhon powers organizations to learn, grow and perform."]}
      user={{ name: "Platform Admin", org: "Super Administrator" }}
    >
      <SupportHeroBanner
        breadcrumb="Platform Admin — Screen 15"
        heading="Billing & Revenue"
        description="Monitor subscriptions, invoices, collections, and platform revenue across all organizations."
        bannerLines={["Smarter revenue.", "Stronger growth."]}
        bannerCaption="People. Platforms. Progress. Together."
        tone="light"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {platformBillingStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RevenueAnalyticsCard
            revenueLabels={monthlyRevenueLabels}
            revenueValues={monthlyRevenueValues}
            revenueTrendLabel="+12%"
            revenueByPlan={revenueByPlan}
            planTotal="$748K"
            collected={collectionsSummary.collected}
            collectedPercent={collectionsSummary.collectedPercent}
            outstanding={collectionsSummary.outstanding}
            outstandingPercent={collectionsSummary.outstandingPercent}
            collectionsByMonth={collectionsByMonth}
          />
        </div>
        <div className="flex flex-col gap-5">
          <FeedCard title="Recent Invoices / Payment Activity" items={recentInvoicePaymentActivity} />
          <FeedCard title="Outstanding Balances" items={outstandingBalances} />
          <FeedCard title="Upcoming Renewals" items={upcomingRenewals} />
        </div>
      </div>

      <OrganizationBillingOverviewCard rows={orgBillingRows} />

      <RecentTransactionsCard rows={recentTransactions} />
    </AppShell>
  );
}
