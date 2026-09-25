import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatCard } from "@/components/cards/StatCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { RetentionComplianceSnapshotCard } from "@/components/cards/RetentionComplianceSnapshotCard";
import { AuditLogDirectoryCard } from "@/components/tables/AuditLogDirectoryCard";
import { RecentExportJobsCard } from "@/components/tables/RecentExportJobsCard";
import { FlaggedEventsCard } from "@/components/tables/FlaggedEventsCard";
import { ScheduledReportsCard } from "@/components/tables/ScheduledReportsCard";
import { orgBannerStatsWithTagline } from "@/lib/data/shared";
import {
  auditStats,
  auditLogs,
  auditCategoryDistribution,
  recentExportJobs,
  flaggedEvents,
  scheduledReports,
  retentionSnapshot,
  auditQuickActions,
} from "@/lib/data/audit";

export default function AuditReportsPage() {
  return (
    <AppShell screenLabel="Screen 24" showHeaderTitle={false} searchPlaceholder="Search for employees, courses, trainers, or anything...">
      <PageHero
        breadcrumb="Organization Admin / HR-L&D — Screen 24"
        heading="Audit Reports & Exports"
        description="Review audit logs, content actions, employee activity, compliance evidence, and export reports in CSV, PDF, or XLSX."
        stats={orgBannerStatsWithTagline("A more skilled tomorrow, together.")}
        sideLines={["Invest in", "People Today", "Build a Stronger", "Tomorrow"]}
      />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {auditStats.map((stat) => (
          <StatCard key={stat.id} data={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AuditLogDirectoryCard logs={auditLogs} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Audit Category Distribution"
            centerLabel="Events"
            centerValue="12,480"
            data={auditCategoryDistribution}
          />
          <RecentExportJobsCard items={recentExportJobs} />
          <FlaggedEventsCard items={flaggedEvents} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ScheduledReportsCard items={scheduledReports} />
        </div>
        <div className="flex flex-col gap-5">
          <RetentionComplianceSnapshotCard items={retentionSnapshot} />
          <QuickActionsCard actions={auditQuickActions} title="Quick Actions" />
        </div>
      </div>
    </AppShell>
  );
}
