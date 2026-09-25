import { Headphones, Video, Clock, AlertTriangle, Star } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { SupportHeroBanner } from "@/components/layout/SupportHeroBanner";
import { StatTileCard } from "@/components/cards/StatTileCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { ActiveLiveSupportCard } from "@/components/cards/ActiveLiveSupportCard";
import { PriorityQueueCard } from "@/components/cards/PriorityQueueCard";
import { SessionPerformanceCard } from "@/components/cards/SessionPerformanceCard";
import { FeedCard } from "@/components/cards/FeedCard";
import { Select } from "@/components/common/Select";
import { SupportSessionsDirectoryCard } from "@/components/tables/SupportSessionsDirectoryCard";
import { AgentWorkloadCard } from "@/components/tables/AgentWorkloadCard";
import {
  supportSessionsStats,
  supportSessionRows,
  sessionStatusOverview,
  activeLiveSupport,
  priorityQueue,
  sessionPerformanceLabels,
  sessionPerformanceValues,
  recentSupportActivity,
  agentWorkload,
} from "@/lib/data/supportSessions";

export default function PlatformSupportSessionsPage() {
  const sessionPerformanceData = sessionPerformanceLabels.map((label, i) => ({ label, value: sessionPerformanceValues[i] }));

  return (
    <AppShell
      screenLabel="Screen 11"
      searchPlaceholder="Search organizations, users, sessions, or anything..."
      navVariant="platform"
      sidebarFooter={["Better learning for a brighter tomorrow.", "Proshikhon powers organizations to learn, grow and perform."]}
      headerTitle="Platform Admin"
      headerBadge="Platform Admin — Screen 11"
      user={{ name: "Platform Admin", org: "Super Administrator" }}
    >
      <SupportHeroBanner
        breadcrumb="Platform Admin — Screen 11"
        heading="Support Sessions"
        description="Manage support calls, live sessions, escalations, and assistance requests across all organizations."
        bannerLines={["Responsive support.", "Stronger learning operations."]}
        bannerCaption="People. Platforms. Progress. Together."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatTileCard icon={Headphones} iconTone="info" label="Open Support Tickets" value={supportSessionsStats.openTickets.value}>
          <p className="mt-1 text-xs text-emerald-600">{supportSessionsStats.openTickets.helperText}</p>
          <p className="text-xs text-slate-500">{supportSessionsStats.openTickets.note}</p>
        </StatTileCard>
        <StatTileCard icon={Video} iconTone="info" label="Live Sessions Today" value={supportSessionsStats.liveSessionsToday.value}>
          <p className="mt-1 text-xs text-slate-500">{supportSessionsStats.liveSessionsToday.note}</p>
        </StatTileCard>
        <StatTileCard icon={Clock} iconTone="info" label="Avg Response Time" value={supportSessionsStats.avgResponseTime.value}>
          <p className="mt-1 text-xs text-emerald-600">{supportSessionsStats.avgResponseTime.helperText}</p>
          <p className="text-xs text-slate-500">{supportSessionsStats.avgResponseTime.note}</p>
        </StatTileCard>
        <StatTileCard icon={AlertTriangle} iconTone="danger" label="Escalated Cases" value={supportSessionsStats.escalatedCases.value}>
          <p className="mt-1 text-xs text-slate-500">{supportSessionsStats.escalatedCases.note}</p>
        </StatTileCard>
        <StatTileCard icon={Star} iconTone="warning" label="Satisfaction Score" value={supportSessionsStats.satisfactionScore.value}>
          <p className="mt-1 text-xs text-slate-500">{supportSessionsStats.satisfactionScore.note}</p>
        </StatTileCard>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SupportSessionsDirectoryCard sessions={supportSessionRows} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard
            title="Session Status Overview"
            centerLabel="Total Sessions"
            centerValue="126"
            data={sessionStatusOverview}
            headerAction={<Select options={["Last 30 days", "Last 7 days", "Last 90 days"]} className="w-32" />}
          />
          <ActiveLiveSupportCard items={activeLiveSupport} />
          <PriorityQueueCard items={priorityQueue} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <SessionPerformanceCard data={sessionPerformanceData} />
        <FeedCard title="Recent Support Activity" items={recentSupportActivity} />
      </div>

      <AgentWorkloadCard rows={agentWorkload} />
    </AppShell>
  );
}
