import { ShieldCheck, Layers, AlertTriangle, Zap, TrendingUp } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatTileCard } from "@/components/cards/StatTileCard";
import { UptimeTrendCard } from "@/components/cards/UptimeTrendCard";
import { SystemLoadUsageCard } from "@/components/cards/SystemLoadUsageCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { QuickActionsCard } from "@/components/cards/QuickActionsCard";
import { ServiceStatusCard } from "@/components/tables/ServiceStatusCard";
import { RegionalInfrastructureCard } from "@/components/tables/RegionalInfrastructureCard";
import { ActiveIncidentsCard } from "@/components/tables/ActiveIncidentsCard";
import { ScheduledMaintenanceCard } from "@/components/tables/ScheduledMaintenanceCard";
import {
  infrastructureStats,
  serviceStatusRows,
  uptimeTrendLabels,
  uptimeTrendValues,
  uptimeTrendLastDate,
  systemLoadMetrics,
  regionRows,
  incidentRows,
  scheduledMaintenance,
  recentInfrastructureEvents,
  infrastructureQuickActions,
} from "@/lib/data/infrastructureHealth";

export default function PlatformInfrastructureHealthPage() {
  return (
    <AppShell
      screenLabel="Screen 8"
      searchPlaceholder="Search organizations, users, courses, or anything..."
      navVariant="platform"
      sidebarFooter={["Empowering People Building Brighter Tomorrows", "Learn · Grow · Perform"]}
      headerTitle="Platform Admin"
      headerBadge="Platform Admin — Screen 8"
      user={{ name: "Platform Admin", org: "Super Administrator" }}
    >
      <PageHero
        breadcrumb="Platform Admin — Screen 8"
        heading="Infrastructure Health"
        description="Monitor platform uptime, services, incidents, and infrastructure performance across all organizations."
        sideLines={["Reliable systems power", "continuous learning."]}
        sideLinesAccentFrom={99}
        sideDescription="Scalable. Secure. Always On. For a brighter tomorrow."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatTileCard icon={ShieldCheck} iconTone="success" label="Overall Uptime" value={infrastructureStats.overallUptime.value}>
          <p className="mt-1 text-xs text-emerald-600">{infrastructureStats.overallUptime.helperText}</p>
          <p className="text-xs text-slate-500">{infrastructureStats.overallUptime.note}</p>
        </StatTileCard>
        <StatTileCard icon={Layers} iconTone="success" label="Active Services" value={infrastructureStats.activeServices.value}>
          <p className="mt-1 text-xs text-slate-500">{infrastructureStats.activeServices.note}</p>
        </StatTileCard>
        <StatTileCard icon={AlertTriangle} iconTone="danger" label="Open Incidents" value={infrastructureStats.openIncidents.value}>
          <p className="mt-1 text-xs text-rose-600">{infrastructureStats.openIncidents.helperText}</p>
          <p className="text-xs text-slate-500">{infrastructureStats.openIncidents.note}</p>
        </StatTileCard>
        <StatTileCard icon={Zap} iconTone="info" label="Average API Response" value={infrastructureStats.avgApiResponse.value}>
          <p className="mt-1 text-xs text-emerald-600">{infrastructureStats.avgApiResponse.helperText}</p>
          <p className="text-xs text-slate-500">{infrastructureStats.avgApiResponse.note}</p>
        </StatTileCard>
        <StatTileCard icon={TrendingUp} iconTone="danger" label="Error Rate" value={infrastructureStats.errorRate.value}>
          <p className="mt-1 text-xs text-emerald-600">{infrastructureStats.errorRate.helperText}</p>
          <p className="text-xs text-slate-500">{infrastructureStats.errorRate.note}</p>
        </StatTileCard>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <ServiceStatusCard rows={serviceStatusRows} />
        <UptimeTrendCard labels={uptimeTrendLabels} values={uptimeTrendValues} lastDate={uptimeTrendLastDate} labelStride={5} />
      </div>

      <SystemLoadUsageCard metrics={systemLoadMetrics} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <RegionalInfrastructureCard rows={regionRows} />
        <ActiveIncidentsCard rows={incidentRows} />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-3">
        <ScheduledMaintenanceCard rows={scheduledMaintenance} />
        <FeedCard title="Recent Infrastructure Events" items={recentInfrastructureEvents} />
        <QuickActionsCard title="Quick Actions" actions={infrastructureQuickActions} layout="list" />
      </div>
    </AppShell>
  );
}
