import { AppShell } from "@/components/layout/AppShell";
import { SupportHeroBanner } from "@/components/layout/SupportHeroBanner";
import { StatCard } from "@/components/cards/StatCard";
import { PlatformGeneralSettingsCard } from "@/components/cards/PlatformGeneralSettingsCard";
import { PlatformSecurityAccessCard } from "@/components/cards/PlatformSecurityAccessCard";
import { PlatformNotificationPreferencesCard } from "@/components/cards/PlatformNotificationPreferencesCard";
import { PlatformBrandingDefaultsCard } from "@/components/cards/PlatformBrandingDefaultsCard";
import { IntegrationsApiCard } from "@/components/cards/IntegrationsApiCard";
import { BillingComplianceCard } from "@/components/cards/BillingComplianceCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { PlatformConfigActivityCard } from "@/components/tables/PlatformConfigActivityCard";
import {
  platformSettingsStats,
  integrationsApi,
  billingCompliance,
  platformSettingsQuickActions,
  platformConfigActivity,
} from "@/lib/data/platformSettings";

export default function PlatformSettingsPage() {
  return (
    <AppShell
      screenLabel="Screen 13"
      searchPlaceholder="Search organizations, users, sessions, or anything..."
      navVariant="platform"
      showHeaderTitle={false}
      sidebarFooter={["Better learning for a brighter tomorrow.", "Proshikhon powers organizations to learn, grow and perform."]}
      user={{ name: "Platform Admin", org: "Super Administrator" }}
    >
      <SupportHeroBanner
        breadcrumb="Platform Admin — Screen 13"
        heading="Settings"
        description="Configure platform-wide preferences, security, integrations, notifications, and system defaults."
        bannerLines={["Smarter settings.", "Stronger learning operations."]}
        bannerCaption="People. Platforms. Progress. Together."
        tone="light"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {platformSettingsStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <PlatformGeneralSettingsCard />
        <PlatformSecurityAccessCard />
        <PlatformNotificationPreferencesCard />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <PlatformBrandingDefaultsCard />
        <IntegrationsApiCard rows={integrationsApi} />
        <BillingComplianceCard rows={billingCompliance} />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PlatformConfigActivityCard rows={platformConfigActivity} />
        </div>
        <QuickActionsCard title="Quick Actions" subtitle="Common administrative actions." actions={platformSettingsQuickActions} columns={2} />
      </div>
    </AppShell>
  );
}
