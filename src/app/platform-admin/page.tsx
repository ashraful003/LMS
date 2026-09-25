import { Building2, Users2, Armchair, TrendingUp } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { PlatformStatCard } from "@/components/cards/PlatformStatCard";
import { SystemHealthCard } from "@/components/cards/SystemHealthCard";
import { BarChartCard } from "@/components/cards/BarChartCard";
import { TopOrgSeatAllocationCard } from "@/components/cards/TopOrgSeatAllocationCard";
import { AlertsSupportCard } from "@/components/cards/AlertsSupportCard";
import { InsightsPromoCard } from "@/components/cards/InsightsPromoCard";
import { RecentOrganizationsCard } from "@/components/tables/RecentOrganizationsCard";
import { TranscodingQueueCard } from "@/components/tables/TranscodingQueueCard";
import { BackgroundJobsCard } from "@/components/tables/BackgroundJobsCard";
import { Select } from "@/components/common/Select";
import {
  platformStats,
  heroStats,
  systemHealthTiles,
  organizationGrowthData,
  topOrgSeatAllocations,
  recentOrganizations,
  platformAlerts,
  transcodingQueue,
  backgroundJobs,
} from "@/lib/data/platformAdmin";

export default function PlatformAdminDashboardPage() {
  return (
    <AppShell
      screenLabel="Screen 1"
      searchPlaceholder="Search organizations, users, courses, or anything..."
      navVariant="platform"
      sidebarFooter={["Building a smarter workforce together.", "Learn · Grow · Perform"]}
      headerTitle="Platform Dashboard"
      headerBadge="Platform Admin — Screen 1"
      user={{ name: "Platform Admin", org: "Proshikhon" }}
    >
      <PageHero
        heading="Welcome back, Platform Admin"
        emoji="👋"
        badge="Platform Admin — Screen 1"
        description="You're monitoring the Proshikhon ecosystem across all organizations."
        stats={heroStats.map((s) => ({ icon: s.id === "status" ? TrendingUp : s.id === "orgs" ? Building2 : s.id === "learners" ? Users2 : Armchair, label: s.label }))}
        sideText="Empowering organizations through continuous learning."
        sideTextUnderline
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <PlatformStatCard icon={Building2} iconTone="info" label="Total Organizations" value={platformStats.totalOrganizations.value} helperText={platformStats.totalOrganizations.trendLabel} />
        <PlatformStatCard icon={Users2} iconTone="info" label="Active Learners" value={platformStats.activeLearners.value} helperText={platformStats.activeLearners.trendLabel} />
        <PlatformStatCard icon={Armchair} iconTone="info" label="Allocated Seats" value={platformStats.allocatedSeats.value} progress={platformStats.allocatedSeats.utilization} />
        <PlatformStatCard icon={TrendingUp} iconTone="info" label="Monthly Growth" value={platformStats.monthlyGrowth.value} helperText={platformStats.monthlyGrowth.subtitle} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-3">
        <SystemHealthCard tiles={systemHealthTiles} />
        <BarChartCard
          title="Organization Growth"
          legendLabel="Total Organizations"
          data={organizationGrowthData}
          max={30}
          headerAction={<Select options={["Last 6 Months", "Last 3 Months", "Last 12 Months"]} className="w-36" />}
        />
        <TopOrgSeatAllocationCard items={topOrgSeatAllocations} />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentOrganizationsCard organizations={recentOrganizations} />
        </div>
        <AlertsSupportCard items={platformAlerts} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-3">
        <TranscodingQueueCard jobs={transcodingQueue} />
        <BackgroundJobsCard jobs={backgroundJobs} />
        <InsightsPromoCard />
      </div>
    </AppShell>
  );
}
