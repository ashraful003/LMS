import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { VendorSpendSnapshotCard } from "@/components/cards/VendorSpendSnapshotCard";
import { VendorDirectoryCard } from "@/components/tables/VendorDirectoryCard";
import { UpcomingRenewalsCard } from "@/components/tables/UpcomingRenewalsCard";
import { TopPerformingVendorsCard } from "@/components/tables/TopPerformingVendorsCard";
import { orgBannerStatsWithTagline } from "@/lib/data/shared";
import {
  vendorStats,
  vendors,
  vendorCategoryDistribution,
  recentVendorUpdates,
  upcomingRenewals,
  topPerformingVendors,
  vendorSpendMonthly,
  vendorQuickActions,
} from "@/lib/data/vendors";

export default function VendorsPage() {
  return (
    <AppShell screenLabel="Screen 22" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 22"
        heading="Vendor & Training Partners"
        description="Manage external training vendors, partner organizations, contracts, programs, and performance across the organization."
        stats={orgBannerStatsWithTagline("A more skilled tomorrow, together.")}
        sideLines={["Invest in", "People Today", "Build a Stronger", "Tomorrow"]}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {vendorStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <VendorDirectoryCard vendors={vendors} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Vendor Category Distribution"
            centerLabel="Vendors"
            centerValue="28"
            data={vendorCategoryDistribution}
          />
          <FeedCard title="Recent Vendor Updates" items={recentVendorUpdates} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <UpcomingRenewalsCard items={upcomingRenewals} />
        <TopPerformingVendorsCard items={topPerformingVendors} />
        <div className="flex flex-col gap-5">
          <VendorSpendSnapshotCard totalSpend="$67,200" trendLabel="+18% vs previous period" data={vendorSpendMonthly} />
          <QuickActionsCard actions={vendorQuickActions} title="Quick Actions" />
        </div>
      </div>
    </AppShell>
  );
}
