import { AppShell } from "@/components/layout/AppShell";
import { SupportHeroBanner } from "@/components/layout/SupportHeroBanner";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { AuditComplianceSnapshotCard } from "@/components/cards/AuditComplianceSnapshotCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { AuditLogEntriesDirectoryCard } from "@/components/tables/AuditLogEntriesDirectoryCard";
import { RecentLoginActivityCard } from "@/components/tables/RecentLoginActivityCard";
import { SuspiciousActivityCard } from "@/components/tables/SuspiciousActivityCard";
import {
  platformAuditStats,
  platformAuditLogEntries,
  auditEventDistribution,
  recentCriticalEvents,
  recentLoginActivity,
  suspiciousActivity,
  complianceSnapshot,
} from "@/lib/data/platformAuditLogs";

export default function PlatformAuditLogsPage() {
  return (
    <AppShell
      screenLabel="Screen 12"
      searchPlaceholder="Search organizations, users, sessions, or anything..."
      navVariant="platform"
      showHeaderTitle={false}
      sidebarFooter={["Better learning for a brighter tomorrow.", "Proshikhon powers organizations to learn, grow and perform."]}
      user={{ name: "Platform Admin", org: "Super Administrator" }}
    >
      <SupportHeroBanner
        breadcrumb="Platform Admin — Screen 12"
        heading="Audit Logs"
        description="Track administrative actions, security events, and system activity across the platform."
        bannerLines={["Greater transparency.", "A safer learning platform."]}
        bannerCaption="People. Platforms. Progress. Together."
        tone="light"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {platformAuditStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <AuditLogEntriesDirectoryCard entries={platformAuditLogEntries} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Event Distribution"
            centerLabel="Total Events"
            centerValue="12,486"
            data={auditEventDistribution}
            showValues={false}
          />
          <FeedCard title="Recent Critical Events" items={recentCriticalEvents} />
          <AuditComplianceSnapshotCard items={complianceSnapshot} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <RecentLoginActivityCard rows={recentLoginActivity} />
        <SuspiciousActivityCard rows={suspiciousActivity} />
      </div>
    </AppShell>
  );
}
