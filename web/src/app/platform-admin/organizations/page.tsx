import { Building2, Users2, Clock, CalendarClock, Download, Plus, TrendingDown, AlertCircle } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { PlatformStatCard } from "@/components/cards/PlatformStatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { Button } from "@/components/common/Button";
import { OrganizationsDirectoryCard } from "@/components/tables/OrganizationsDirectoryCard";
import { RecentlyAddedOrganizationsCard } from "@/components/tables/RecentlyAddedOrganizationsCard";
import {
  organizationsStats,
  organizations,
  tenantHealthOverview,
  recentRequests,
  recentTenantActivity,
  recentlyAddedOrganizations,
} from "@/lib/data/platformOrganizations";

export default function PlatformOrganizationsPage() {
  return (
    <AppShell
      screenLabel="Screen 2"
      searchPlaceholder="Search organizations, users, courses, or anything..."
      navVariant="platform"
      sidebarFooter={["Building a smarter workforce together.", "Learn · Grow · Perform"]}
      headerTitle="Platform Admin"
      headerBadge="Platform Admin — Screen 2"
      user={{ name: "Platform Admin", org: "Proshikhon" }}
    >
      <PageHero
        heading="Organizations"
        badge="Platform Admin — Screen 2"
        description="Manage tenant organizations, subscriptions, seats, and platform access."
        actions={
          <>
            <Button variant="secondary" icon={<Download className="h-4 w-4" />}>
              Export
            </Button>
            <Button icon={<Plus className="h-4 w-4" />}>Add Organization</Button>
          </>
        }
        sideText="Stronger organizations build a brighter tomorrow."
        sideTextUnderline
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <PlatformStatCard icon={Building2} iconTone="info" label="Total Organizations" value={organizationsStats.totalOrganizations.value} helperText={organizationsStats.totalOrganizations.helperText} />
        <PlatformStatCard icon={Users2} iconTone="info" label="Active Tenants" value={organizationsStats.activeTenants.value} helperText={organizationsStats.activeTenants.helperText} />
        <PlatformStatCard
          icon={Clock}
          iconTone="warning"
          label="Pending Approvals"
          value={organizationsStats.pendingApprovals.value}
          note={{ icon: TrendingDown, label: organizationsStats.pendingApprovals.note, tone: "warning" }}
        />
        <PlatformStatCard
          icon={CalendarClock}
          iconTone="danger"
          label="Expiring This Month"
          value={organizationsStats.expiringThisMonth.value}
          note={{ icon: AlertCircle, label: organizationsStats.expiringThisMonth.note, tone: "danger" }}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <OrganizationsDirectoryCard organizations={organizations} totalCount={Number(organizationsStats.totalOrganizations.value)} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard title="Tenant Health Overview" centerLabel="Tenants" centerValue="24" data={tenantHealthOverview} />
          <FeedCard title="Recent Requests" items={recentRequests} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentlyAddedOrganizationsCard organizations={recentlyAddedOrganizations} />
        </div>
        <FeedCard title="Recent Tenant Activity" items={recentTenantActivity} />
      </div>
    </AppShell>
  );
}
