import { Users2, TrendingUp, ShieldCheck, GraduationCap, UserX } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatTileCard } from "@/components/cards/StatTileCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { RecentAccessRequestsCard } from "@/components/cards/RecentAccessRequestsCard";
import { RecentlyActiveUsersCard } from "@/components/cards/RecentlyActiveUsersCard";
import { NewUsersThisMonthCard } from "@/components/cards/NewUsersThisMonthCard";
import { UsersDirectoryCard } from "@/components/tables/UsersDirectoryCard";
import {
  userOverviewStats,
  platformUsers,
  userDistribution,
  recentAccessRequests,
  recentlyActiveUsers,
  newUsersDaily,
  newUsersSummary,
} from "@/lib/data/userOverview";

export default function PlatformUserOverviewPage() {
  return (
    <AppShell
      screenLabel="Screen 7"
      searchPlaceholder="Search organizations, users, courses, or anything..."
      navVariant="platform"
      sidebarFooter={["Empowering People Building Brighter Tomorrows", "Learn · Grow · Perform"]}
      headerTitle="Platform Admin"
      headerBadge="Platform Admin — Screen 7"
      user={{ name: "Platform Admin", org: "Super Administrator" }}
    >
      <PageHero
        badge="Platform Admin — Screen 7"
        badgeAbove
        heading="User Overview"
        description="Monitor learners, admins, and tenant users across all organizations."
        sideLines={["More Learners.", "A Brighter Tomorrow."]}
        sideLinesAccentFrom={1}
        sideDescription="Transforming organizations through continuous learning."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatTileCard icon={Users2} iconTone="info" label="Total Users" value={userOverviewStats.totalUsers.value}>
          <p className="mt-1 text-xs text-emerald-600">{userOverviewStats.totalUsers.helperText}</p>
          <p className="text-xs text-slate-500">{userOverviewStats.totalUsers.note}</p>
        </StatTileCard>
        <StatTileCard icon={TrendingUp} iconTone="success" label="Active This Month" value={userOverviewStats.activeThisMonth.value}>
          <p className="mt-1 text-xs text-emerald-600">{userOverviewStats.activeThisMonth.helperText}</p>
          <p className="text-xs text-slate-500">{userOverviewStats.activeThisMonth.note}</p>
        </StatTileCard>
        <StatTileCard icon={ShieldCheck} iconTone="info" label="Organization Admins" value={userOverviewStats.organizationAdmins.value}>
          <p className="mt-1 text-xs text-emerald-600">{userOverviewStats.organizationAdmins.helperText}</p>
          <p className="text-xs text-slate-500">{userOverviewStats.organizationAdmins.note}</p>
        </StatTileCard>
        <StatTileCard icon={GraduationCap} iconTone="info" label="Learners" value={userOverviewStats.learners.value}>
          <p className="mt-1 text-xs text-emerald-600">{userOverviewStats.learners.helperText}</p>
          <p className="text-xs text-slate-500">{userOverviewStats.learners.note}</p>
        </StatTileCard>
        <StatTileCard icon={UserX} iconTone="danger" label="Suspended / Inactive" value={userOverviewStats.suspendedInactive.value}>
          <p className="mt-1 text-xs text-rose-600">{userOverviewStats.suspendedInactive.helperText}</p>
          <p className="text-xs text-slate-500">{userOverviewStats.suspendedInactive.note}</p>
        </StatTileCard>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <UsersDirectoryCard users={platformUsers} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard title="User Distribution" centerLabel="Total Users" centerValue="28,460" data={userDistribution} />
          <RecentAccessRequestsCard items={recentAccessRequests} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <NewUsersThisMonthCard
            data={newUsersDaily}
            newUsersValue={newUsersSummary.newUsersThisMonth.value}
            newUsersTrend={newUsersSummary.newUsersThisMonth.trend}
            invitedByAdmins={newUsersSummary.invitedByAdmins}
            selfRegistrations={newUsersSummary.selfRegistrations}
          />
        </div>
        <RecentlyActiveUsersCard users={recentlyActiveUsers} />
      </div>
    </AppShell>
  );
}
