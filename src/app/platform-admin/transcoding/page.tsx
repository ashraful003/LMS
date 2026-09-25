import { Video, Cog, AlertTriangle, CheckCircle2, Clock, Database } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PageHero } from "@/components/layout/PageHero";
import { StatTileCard } from "@/components/cards/StatTileCard";
import { DonutOverviewCard } from "@/components/cards/DonutOverviewCard";
import { RecentFailuresCard } from "@/components/cards/RecentFailuresCard";
import { ProcessingNodesCard } from "@/components/cards/ProcessingNodesCard";
import { OutputFormatBreakdownCard } from "@/components/cards/OutputFormatBreakdownCard";
import { TranscodingJobsDirectoryCard } from "@/components/tables/TranscodingJobsDirectoryCard";
import { RecentQueueActivityCard } from "@/components/tables/RecentQueueActivityCard";
import {
  transcodingStats,
  transcodingJobs,
  queueStatusOverview,
  recentFailures,
  processingNodes,
  activeWorkers,
  recentQueueActivity,
  outputFormatBreakdown,
} from "@/lib/data/transcodingQueue";

export default function PlatformTranscodingQueuePage() {
  return (
    <AppShell
      screenLabel="Screen 9"
      searchPlaceholder="Search organizations, users, courses, or anything..."
      navVariant="platform"
      sidebarFooter={["Empowering People Building Brighter Tomorrows", "Learn · Grow · Perform"]}
      headerTitle="Platform Admin"
      headerBadge="Platform Admin — Screen 9"
      user={{ name: "Platform Admin", org: "Super Administrator" }}
    >
      <PageHero
        breadcrumb="Platform Admin — Screen 9"
        heading="Transcoding Queue"
        description="Track video and media processing jobs across all tenant organizations."
        sideLines={["Scalable media.", "Broader learning impact."]}
        sideLinesAccentFrom={99}
        sideDescription="Powering high-quality learning experiences for every organization."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-6">
        <StatTileCard icon={Video} iconTone="info" label="Total Jobs" value={transcodingStats.totalJobs.value}>
          <p className="mt-1 text-xs text-emerald-600">{transcodingStats.totalJobs.helperText}</p>
          <p className="text-xs text-slate-500">{transcodingStats.totalJobs.note}</p>
        </StatTileCard>
        <StatTileCard icon={Cog} iconTone="info" label="Processing Now" value={transcodingStats.processingNow.value}>
          <p className="mt-1 text-xs text-emerald-600">{transcodingStats.processingNow.helperText}</p>
          <p className="text-xs text-slate-500">{transcodingStats.processingNow.note}</p>
        </StatTileCard>
        <StatTileCard icon={AlertTriangle} iconTone="danger" label="Failed Jobs" value={transcodingStats.failedJobs.value}>
          <p className="mt-1 text-xs text-emerald-600">{transcodingStats.failedJobs.helperText}</p>
          <p className="text-xs text-slate-500">{transcodingStats.failedJobs.note}</p>
        </StatTileCard>
        <StatTileCard icon={CheckCircle2} iconTone="success" label="Completed Today" value={transcodingStats.completedToday.value}>
          <p className="mt-1 text-xs text-emerald-600">{transcodingStats.completedToday.helperText}</p>
          <p className="text-xs text-slate-500">{transcodingStats.completedToday.note}</p>
        </StatTileCard>
        <StatTileCard icon={Clock} iconTone="info" label="Avg. Processing Time" value={transcodingStats.avgProcessingTime.value}>
          <p className="mt-1 text-xs text-emerald-600">{transcodingStats.avgProcessingTime.helperText}</p>
          <p className="text-xs text-slate-500">{transcodingStats.avgProcessingTime.note}</p>
        </StatTileCard>
        <StatTileCard icon={Database} iconTone="success" label="Queue Health" value={transcodingStats.queueHealth.value}>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-emerald-600">
            <span className="h-1.5 w-1.5 flex-none rounded-full bg-emerald-500" />
            {transcodingStats.queueHealth.note}
          </p>
        </StatTileCard>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TranscodingJobsDirectoryCard jobs={transcodingJobs} />
        </div>
        <div className="flex flex-col gap-5">
          <DonutOverviewCard title="Queue Status Overview" centerLabel="Total Jobs" centerValue="1,248" data={queueStatusOverview} />
          <RecentFailuresCard items={recentFailures} />
          <ProcessingNodesCard nodes={processingNodes} activeWorkers={activeWorkers} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <RecentQueueActivityCard rows={recentQueueActivity} />
        <OutputFormatBreakdownCard items={outputFormatBreakdown} />
      </div>
    </AppShell>
  );
}
