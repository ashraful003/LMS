import { AppShell } from "@/components/layout/AppShell";
import { SupportHeroBanner } from "@/components/layout/SupportHeroBanner";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { Select } from "@/components/common/Select";
import { FeedCard } from "@/components/cards/FeedCard";
import { AlertPreferencesSnapshotCard } from "@/components/cards/AlertPreferencesSnapshotCard";
import { NotificationActivityTrendCard } from "@/components/cards/NotificationActivityTrendCard";
import { DeliveryChannelsPerformanceCard } from "@/components/cards/DeliveryChannelsPerformanceCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { NotificationsAlertsDirectoryCard } from "@/components/tables/NotificationsAlertsDirectoryCard";
import { RecentlyResolvedAlertsCard } from "@/components/tables/RecentlyResolvedAlertsCard";
import {
  notificationsAlertsStats,
  notificationRows,
  notificationCategoryDistribution,
  recentCriticalAlerts,
  pendingApprovals,
  alertPreferencesSnapshot,
  notificationActivityLabels,
  notificationActivityTotals,
  notificationActivityCritical,
  notificationActivityHighlightIndex,
  deliveryChannels,
  recentlyResolvedAlerts,
  notificationsQuickActions,
} from "@/lib/data/notificationsAlerts";

export default function PlatformNotificationsAlertsPage() {
  return (
    <AppShell
      screenLabel="Screen 14"
      searchPlaceholder="Search organizations, users, sessions, or anything..."
      navVariant="platform"
      showHeaderTitle={false}
      sidebarFooter={["Better learning for a brighter tomorrow.", "Proshikhon powers organizations to learn, grow and perform."]}
      user={{ name: "Platform Admin", org: "Super Administrator" }}
    >
      <SupportHeroBanner
        breadcrumb="Platform Admin — Screen 14"
        heading="Notifications & Alerts"
        description="Monitor platform-wide notifications, incidents, reminders, approvals, and operational alerts."
        bannerLines={["Timely alerts.", "Stronger operations."]}
        bannerCaption="People. Platforms. Progress. Together."
        tone="light"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {notificationsAlertsStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <NotificationsAlertsDirectoryCard rows={notificationRows} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Notification Category Distribution"
            centerLabel="Total"
            centerValue="1,842"
            data={notificationCategoryDistribution}
            headerAction={<Select options={["Last 7 days", "Last 30 days", "Last 90 days"]} className="w-32" />}
            showValues={false}
          />
          <FeedCard title="Recent Critical Alerts" items={recentCriticalAlerts} />
          <FeedCard title="Pending Approvals" items={pendingApprovals} />
          <AlertPreferencesSnapshotCard rows={alertPreferencesSnapshot} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <NotificationActivityTrendCard
          labels={notificationActivityLabels}
          totals={notificationActivityTotals}
          critical={notificationActivityCritical}
          highlightIndex={notificationActivityHighlightIndex}
        />
        <DeliveryChannelsPerformanceCard rows={deliveryChannels} />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentlyResolvedAlertsCard rows={recentlyResolvedAlerts} />
        </div>
        <QuickActionsCard title="Quick Actions" actions={notificationsQuickActions} columns={2} />
      </div>
    </AppShell>
  );
}
