import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { ComboChartCard } from "@/components/cards/ComboChartCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { Select } from "@/components/common/Select";
import { SeatAllocationDirectoryCard } from "@/components/tables/SeatAllocationDirectoryCard";
import { RenewalExpiryOverviewCard } from "@/components/tables/RenewalExpiryOverviewCard";
import { orgBannerStatsWithTagline } from "@/lib/data/shared";
import {
  seatStats,
  departmentSeatAllocations,
  seatUtilizationDistribution,
  recentAllocationUpdates,
  pendingSeatRequests,
  departmentUsageTrendLabels,
  departmentUsageTrendBars,
  renewalOverview,
  seatsQuickActions,
} from "@/lib/data/seats";

export default function SeatsPage() {
  return (
    <AppShell screenLabel="Screen 27" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 27"
        heading="Seat Allocation & License Usage"
        description="Manage employee seat assignments, plan utilization, renewals, and learning license distribution across the organization."
        stats={orgBannerStatsWithTagline("A more skilled tomorrow, together.")}
        sideLines={["Empowered", "People", "Stronger", "Organizations"]}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {seatStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="flex flex-col gap-5 lg:col-span-2">
          <SeatAllocationDirectoryCard rows={departmentSeatAllocations} />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <ComboChartCard
              title="Department Usage Trend"
              labels={departmentUsageTrendLabels}
              bars={departmentUsageTrendBars}
              barMax={1000}
              headerAction={<Select options={["Last 6 Months", "Last 3 Months", "Last 12 Months"]} className="w-36" />}
            />
            <RenewalExpiryOverviewCard rows={renewalOverview} />
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Seat Utilization Distribution"
            centerLabel="Utilized"
            centerValue="86%"
            data={seatUtilizationDistribution}
          />
          <FeedCard title="Recent Allocation Updates" items={recentAllocationUpdates} />
          <FeedCard title="Pending Seat Requests" items={pendingSeatRequests} />
          <QuickActionsCard actions={seatsQuickActions} title="Quick Actions" />
        </div>
      </div>
    </AppShell>
  );
}
