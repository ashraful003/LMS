import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { RoleDirectoryCard } from "@/components/tables/RoleDirectoryCard";
import { PermissionMatrixCard } from "@/components/tables/PermissionMatrixCard";
import { orgBannerStatsWithTagline } from "@/lib/data/shared";
import {
  rolesStats,
  roles,
  permissionDistribution,
  recentAccessRequestFeed,
  permissionMatrix,
  roleChangesFeed,
  rolesQuickActions,
} from "@/lib/data/roles";

export default function RolesAccessPage() {
  return (
    <AppShell screenLabel="Screen 23" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 23"
        heading="Roles & Access Control"
        description="Manage organization-wide user roles, department admins, access groups, permission rules, and approval workflows."
        stats={orgBannerStatsWithTagline("A more skilled tomorrow, together.")}
        sideLines={["Invest in", "People Today", "Build a Stronger", "Tomorrow"]}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {rolesStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RoleDirectoryCard roles={roles} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Permission Distribution"
            centerLabel="Permissions"
            centerValue="142"
            data={permissionDistribution}
          />
          <FeedCard title="Recent Access Requests" items={recentAccessRequestFeed} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PermissionMatrixCard rows={permissionMatrix} />
        </div>
        <div className="flex flex-col gap-5">
          <FeedCard title="Recent Role Changes" items={roleChangesFeed} />
          <QuickActionsCard actions={rolesQuickActions} title="Quick Actions" />
        </div>
      </div>
    </AppShell>
  );
}
