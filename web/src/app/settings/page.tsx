import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { OrganizationSettingsCard } from "@/components/cards/OrganizationSettingsCard";
import { SecurityAccessCard } from "@/components/cards/SecurityAccessCard";
import { BrandingCommunicationCard } from "@/components/cards/BrandingCommunicationCard";
import { ComplianceSnapshotCard } from "@/components/cards/ComplianceSnapshotCard";
import { ConnectedAppsCard } from "@/components/cards/ConnectedAppsCard";
import { NotificationsAlertsCard } from "@/components/cards/NotificationsAlertsCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { RecentConfigActivityCard } from "@/components/tables/RecentConfigActivityCard";
import {
  settingsStats,
  complianceSnapshot,
  connectedApps,
  notificationRules,
  recentConfigActivity,
  settingsQuickActions,
} from "@/lib/data/settings";

export default function SettingsPage() {
  return (
    <AppShell screenLabel="Screen 13" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 13"
        heading="Settings"
        description="Configure organization-wide preferences, security, branding, notifications, integrations, and learning defaults."
        sideText="Better settings unlock brighter learning journeys."
        sideTextUnderline
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {settingsStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 2xl:grid-cols-4">
        <div className="2xl:col-span-3">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-3">
            <OrganizationSettingsCard />
            <SecurityAccessCard />
            <BrandingCommunicationCard />
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <ComplianceSnapshotCard
            title="Organization Compliance Snapshot"
            overallLabel="Compliant"
            overallValue="92%"
            items={complianceSnapshot}
          />
          <ConnectedAppsCard title="Connected Apps & Integrations" apps={connectedApps} />
          <QuickActionsCard actions={settingsQuickActions} title="Quick Actions" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <NotificationsAlertsCard title="Notifications & Alerts" rules={notificationRules} />
        <RecentConfigActivityCard title="Recent Configuration Activity" rows={recentConfigActivity} />
      </div>
    </AppShell>
  );
}
