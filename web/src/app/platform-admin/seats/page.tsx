import { Users2, User, Armchair, Clock, Coins } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatTileCard } from "@/components/cards/StatTileCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { UpgradeRequestsCard } from "@/components/cards/UpgradeRequestsCard";
import { RenewalAlertsCard } from "@/components/cards/RenewalAlertsCard";
import { OrgSeatAllocationDirectoryCard } from "@/components/tables/OrgSeatAllocationDirectoryCard";
import { SeatAdjustmentHistoryCard } from "@/components/tables/SeatAdjustmentHistoryCard";
import {
  seatManagementStats,
  orgSeatAllocations,
  seatAllocationOverview,
  upgradeRequests,
  renewalAlerts,
  seatAdjustmentHistory,
} from "@/lib/data/seatManagement";

export default function PlatformSeatManagementPage() {
  return (
    <AppShell
      screenLabel="Screen 6"
      searchPlaceholder="Search organizations, users, courses, or anything..."
      navVariant="platform"
      sidebarFooter={["Empowering People Building Brighter Tomorrows", "Learn · Grow · Perform"]}
      headerTitle="Platform Admin"
      headerBadge="Platform Admin — Screen 6"
      user={{ name: "Platform Admin", org: "Super Administrator" }}
    >
      <PageHero
        badge="Platform Admin — Screen 6"
        badgeAbove
        heading="License / Seat Management"
        description="Allocate and monitor organization seat licenses, track usage, and ensure smooth learning experiences for all your organizations."
        sideLines={["More Learners.", "A Brighter Tomorrow."]}
        sideLinesAccentFrom={1}
        sideDescription="Transforming organizations through continuous learning."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatTileCard icon={Users2} iconTone="info" label="Total Allocated Seats" value={seatManagementStats.totalAllocatedSeats.value}>
          <p className="mt-1 text-xs text-emerald-600">{seatManagementStats.totalAllocatedSeats.helperText}</p>
          <p className="text-xs text-slate-500">{seatManagementStats.totalAllocatedSeats.note}</p>
        </StatTileCard>
        <StatTileCard icon={User} iconTone="success" label="Active Learners" value={seatManagementStats.activeLearners.value}>
          <p className="mt-1 text-xs text-emerald-600">{seatManagementStats.activeLearners.helperText}</p>
          <p className="text-xs text-slate-500">{seatManagementStats.activeLearners.note}</p>
        </StatTileCard>
        <StatTileCard icon={Armchair} iconTone="info" label="Available Seats" value={seatManagementStats.availableSeats.value}>
          <p className="mt-1 text-xs text-slate-500">{seatManagementStats.availableSeats.note}</p>
        </StatTileCard>
        <StatTileCard icon={Clock} iconTone="warning" label="Expiring Plans" value={seatManagementStats.expiringPlans.value}>
          <p className="mt-1 text-xs text-rose-600">{seatManagementStats.expiringPlans.helperText}</p>
          <p className="text-xs text-slate-500">{seatManagementStats.expiringPlans.note}</p>
        </StatTileCard>
        <StatTileCard icon={Coins} iconTone="success" label="Monthly Recurring License Revenue" value={seatManagementStats.monthlyRevenue.value}>
          <p className="mt-1 text-xs text-emerald-600">{seatManagementStats.monthlyRevenue.helperText}</p>
          <p className="text-xs text-slate-500">{seatManagementStats.monthlyRevenue.note}</p>
        </StatTileCard>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <OrgSeatAllocationDirectoryCard organizations={orgSeatAllocations} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard title="Seat Allocation Overview" centerLabel="Total Seats" centerValue="12,500" data={seatAllocationOverview} />
          <UpgradeRequestsCard requests={upgradeRequests} />
          <RenewalAlertsCard alerts={renewalAlerts} />
        </div>
      </div>

      <SeatAdjustmentHistoryCard items={seatAdjustmentHistory} />
    </AppShell>
  );
}
